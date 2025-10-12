import Auction from "../models/auction.model.js";
import Bid from "../models/bid.model.js";
import User from "../models/user.model.js";

import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * POST /api/v1/auctions
 * Frontend posts filters; return matching auctions (or all if no filters)
 */
export const listAuctions = asyncHandler(async (req, res) => {
  const { status, sellerId, categoryId, q } = req.body || {};

  const filter = {};
  if (status) filter.status = status;                // e.g., "live" | "upcoming" | "closed"
  if (sellerId) filter.seller = sellerId;
  if (categoryId) filter.category = categoryId;
  if (q) filter.$text = { $search: q };

  const auctions = await Auction.find(filter)
    .populate("seller", "fullName email userType")
    .populate("category")
    .sort({ createdAt: -1 });

  return res.json(new ApiResponse(200, { auctions }));
});

/**
 * POST /api/v1/auctions/create-auction
 * Requires seller/admin
 */
export const createAuction = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    basePrice,
    startTime,
    endTime,
    category,   // category id
    city,       // city id
  } = req.body;

  if (!title || !basePrice || !startTime || !endTime) {
    throw new ApiError(400, "Missing required fields");
  }

  const payload = {
    title,
    description,
    basePrice,
    startTime,
    endTime,
    category,
    city,
    seller: req.user._id,
    status: "upcoming", // default
  };

  // If multer stored an image
  if (req.file) {
    // set the path or URL depending on your uploader
    payload.image = req.file.path || req.file.location || null;
  }

  const created = await Auction.create(payload);
  return res.status(201).json(new ApiResponse(201, { auction: created }, "Auction created"));
});

/**
 * GET /api/v1/auctions/:id
 */
export const getAuctionById = asyncHandler(async (req, res) => {
  const auction = await Auction.findById(req.params.id)
    .populate("seller", "fullName email userType")
    .populate("category")
    .populate("city");

  if (!auction) throw new ApiError(404, "Auction not found");
  return res.json(new ApiResponse(200, { auction }));
});

/**
 * POST /api/v1/auctions/:id/status
 * Requires seller/admin
 */
export const updateAuctionStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // "upcoming" | "live" | "closed"
  if (!status) throw new ApiError(400, "Status is required");

  const updated = await Auction.findByIdAndUpdate(
    req.params.id,
    { $set: { status } },
    { new: true }
  );

  if (!updated) throw new ApiError(404, "Auction not found");
  return res.json(new ApiResponse(200, { auction: updated }, "Status updated"));
});

/**
 * GET /api/v1/auctions/user-auctions
 * Requires seller/admin — list auctions created by the current user
 */
export const getSellerAuctions = asyncHandler(async (req, res) => {
  const list = await Auction.find({ seller: req.user._id })
    .populate("category")
    .sort({ createdAt: -1 });

  return res.json(new ApiResponse(200, { auctions: list }));
});

/**
 * DELETE /api/v1/auctions/delete/:id
 * Seller/admin can delete their auction
 */
export const deleteAuction = asyncHandler(async (req, res) => {
  const auction = await Auction.findById(req.params.id);
  if (!auction) throw new ApiError(404, "Auction not found");

  // if not admin, must be owner
  if (String(auction.seller) !== String(req.user._id) && req.user.userType !== "admin") {
    throw new ApiError(403, "Not allowed");
  }

  await auction.deleteOne();
  return res.json(new ApiResponse(200, null, "Auction deleted"));
});

/**
 * DELETE /api/v1/auctions/admin-delete/:id
 * Admin only
 */
export const adminDeleteAuction = asyncHandler(async (req, res) => {
  const auction = await Auction.findById(req.params.id);
  if (!auction) throw new ApiError(404, "Auction not found");

  await auction.deleteOne();
  return res.json(new ApiResponse(200, null, "Auction deleted by admin"));
});

/**
 * PUT /api/v1/auctions/update/:id
 * Seller/admin
 */
export const updateAuction = asyncHandler(async (req, res) => {
  const update = { ...req.body };

  // If file uploaded
  if (req.file) {
    update.image = req.file.path || req.file.location || null;
  }

  const updated = await Auction.findByIdAndUpdate(
    req.params.id,
    { $set: update },
    { new: true }
  );

  if (!updated) throw new ApiError(404, "Auction not found");
  return res.json(new ApiResponse(200, { auction: updated }, "Auction updated"));
});

/**
 * GET /api/v1/auctions/live-auctions
 */
export const getLiveAuctions = asyncHandler(async (req, res) => {
  const list = await Auction.find({ status: "live" })
    .populate("seller", "fullName")
    .populate("category")
    .sort({ startTime: 1 });

  return res.json(new ApiResponse(200, { auctions: list }));
});

/**
 * GET /api/v1/auctions/upcoming-auctions
 */
export const getUpcomingAuctions = asyncHandler(async (req, res) => {
  const now = new Date();
  const list = await Auction.find({
    $or: [
      { status: "upcoming" },
      { startTime: { $gt: now } },
    ],
  })
    .populate("seller", "fullName")
    .populate("category")
    .sort({ startTime: 1 });

  return res.json(new ApiResponse(200, { auctions: list }));
});

/**
 * PUT /api/v1/auctions/update-payment-status/:id
 */
export const updatePaymentStatus = asyncHandler(async (req, res) => {
  const updated = await Auction.findByIdAndUpdate(
    req.params.id,
    { $set: { paymentStatus: "paid" } },
    { new: true }
  );
  if (!updated) throw new ApiError(404, "Auction not found");
  return res.json(new ApiResponse(200, { auction: updated }, "Payment status updated"));
});

/**
 * GET /api/v1/auctions/:id/winner
 * Winner = highest bid
 */
export const getWinnerDetail = asyncHandler(async (req, res) => {
  const auctionId = req.params.id;
  const topBid = await Bid.findOne({ auction: auctionId })
    .sort({ amount: -1 })
    .populate("bidder", "fullName email");

  if (!topBid) {
    return res.json(new ApiResponse(200, { winner: null }, "No bids yet"));
  }

  return res.json(new ApiResponse(200, {
    winner: {
      bidder: topBid.bidder,
      amount: topBid.amount,
      bidId: topBid._id,
    }
  }, "Winner fetched"));
});

/**
 * GET /api/v1/auctions/user-bids
 * Returns the auctions where the current user has placed bids, with basic info
 */
export const getUserBidsAuctions = asyncHandler(async (req, res) => {
  // find bids by current user
  const myBids = await Bid.find({ bidder: req.user._id }).sort({ createdAt: -1 });

  // get unique auction ids
  const auctionIds = [...new Set(myBids.map(b => String(b.auction)))];

  // pull auctions
  const auctions = await Auction.find({ _id: { $in: auctionIds } })
    .populate("seller", "fullName")
    .populate("category")
    .sort({ startTime: -1 });

  return res.json(new ApiResponse(200, { auctions }));
});
