import mongoose from "mongoose";

const userPaymentMethodSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    provider: { type: String, default: "stripe" },
    last4: { type: String, default: "" },
    brand: { type: String, default: "" },
    tokenId: { type: String, default: "" },
    verified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("UserPaymentMethod", userPaymentMethodSchema);
