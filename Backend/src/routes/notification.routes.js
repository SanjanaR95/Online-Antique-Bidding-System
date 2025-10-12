import { Router } from "express";
import {
  getNotificationForUser, markNotificationAsRead, sendNewBidNotification, markAllNotificationsAsRead
} from "../controllers/notification.controller.js";
import { protect } from "../middlewares/auth.js";

const router = Router();

router.get("/get-notifications", protect, getNotificationForUser);
router.put("/mark-as-read/:id", protect, markNotificationAsRead);
router.put("/mark-all-as-read", protect, markAllNotificationsAsRead);
router.post("/send-notification", protect, sendNewBidNotification);

export default router;
