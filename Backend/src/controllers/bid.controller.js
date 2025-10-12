import Bid from "../models/bid.model.js";
import Auction from "../models/auction.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const placeBid = asyncHandler(async (req, res) => {
  const { amount } = req.body;
  const auctionId = req.params.id;

  const auction = await Auction.findById(auctionId);
  if (!auction) return res.status(404).json({ message: "Auction not found" });

  if (new Date() > new Date(auction.endTime))
    return res.status(400).json({ message: "Auction time is over" });

  const current = auction.startingPrice;
  if (amount <= current) return res.status(400).json({ message: "Bid must be greater than current" });

  await Bid.create({
    auction: auctionId,
    bidder: req.user._id,
    bidAmount: amount
  });

  // update current bid on auction
  auction.startingPrice = amount;
  await auction.save();

  res.json(new ApiResponse(200, null, "Bid placed"));
});

export const getAllBidsForAuction = asyncHandler(async (req, res) => {
  const bids = await Bid.find({ auction: req.params.id })
    .sort({ bidTime: -1 })
    .populate("bidder", "fullName profilePicture");
  res.json(new ApiResponse(200, { bids }));
});

// winner selection (simple highest bid)
export const selectAuctionWinner = asyncHandler(async (req, res) => {
  const auctionId = req.params.id;
  const top = await Bid.find({ auction: auctionId }).sort({ bidAmount: -1, bidTime: 1 }).limit(1);
  if (!top.length) return res.status(400).json({ message: "No bids" });

  const winner = top[0];
  const updated = await Auction.findByIdAndUpdate(
    auctionId,
    {
      $set: {
        status: "over",
        winner: {
          bidder: winner.bidder,
          bidAmount: winner.bidAmount,
          bidTime: winner.bidTime
        }
      }
    },
    { new: true }
  ).populate("winner.bidder", "fullName profilePicture");

  res.json(new ApiResponse(200, { data: updated.winner }, "Winner selected"));
});

// list of auctions the current user has bids in
export const getAuctionsUserBids = asyncHandler(async (req, res) => {
  const bids = await Bid.find({ bidder: req.user._id }).select("auction");
  const auctionIds = [...new Set(bids.map((b) => String(b.auction)))];
  res.json(new ApiResponse(200, { data: auctionIds }));
});
