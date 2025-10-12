import Notification from "../models/notification.model.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getNotificationForUser = asyncHandler(async (req, res) => {
  const data = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(new ApiResponse(200, { data }));
});

export const markNotificationAsRead = asyncHandler(async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, { $set: { read: true } });
  res.json(new ApiResponse(200, null, "Marked as read"));
});

export const sendNewBidNotification = asyncHandler(async (req, res) => {
  const { auctionId, type, newBidAmount, id, fullName } = req.body;
  await Notification.create({
    user: id || req.user._id,
    type: type || "BID_PLACED",
    message: `${fullName || "Someone"} placed a bid of $${newBidAmount} on auction ${auctionId}`,
    data: { auctionId, newBidAmount }
  });
  res.json(new ApiResponse(200, null, "Notification sent"));
});

export const markAllNotificationsAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { $set: { read: true } });
  res.json(new ApiResponse(200, null, "All marked as read"));
});
