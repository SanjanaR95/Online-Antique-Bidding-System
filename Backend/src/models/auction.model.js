import mongoose from "mongoose";

const auctionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "ProductCategory", required: true },
    location: { type: mongoose.Schema.Types.ObjectId, ref: "City", required: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    startingPrice: { type: Number, required: true, min: 0 },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: { type: String, enum: ["upcoming", "live", "over"], default: "upcoming" },
    winner: {
      bidder: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      bidAmount: Number,
      bidTime: Date
    },
    paymentStatus: { type: String, enum: ["pending", "paid"], default: "pending" }
  },
  { timestamps: true }
);

export default mongoose.model("Auction", auctionSchema, "auctions");
