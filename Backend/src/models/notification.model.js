import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: ["BID_PLACED", "WINNER_SELECTED", "GENERIC"],
      default: "GENERIC"
    },
    message: { type: String, default: "" },
    data: { type: Object, default: {} },
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema, "notifications");
