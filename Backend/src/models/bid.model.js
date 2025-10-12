import mongoose from "mongoose";

const bidSchema = new mongoose.Schema(
  {
    auction: { type: mongoose.Schema.Types.ObjectId, ref: "Auction", required: true },
    bidder: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bidAmount: { type: Number, required: true, min: 1 },
    bidTime: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Bid", bidSchema, "bids");
