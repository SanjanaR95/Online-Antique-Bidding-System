import { Router } from "express";
import {
  createAuction,
  listAuctions,
  getAuctionById,
  updateAuctionStatus,
  getSellerAuctions,
  deleteAuction,
  adminDeleteAuction,
  updateAuction,
  getLiveAuctions,
  getUpcomingAuctions,
  updatePaymentStatus,
  getWinnerDetail,
  getUserBidsAuctions,   // << now exported by controller
} from "../controllers/auction.controller.js";

import { protect, authorize } from "../middlewares/auth.js";
import { upload } from "../middlewares/multer.js";

const router = Router();

/**
 * Order matters!
 * Keep specific/static routes BEFORE dynamic "/:id"
 */

// Public lists
router.get("/live-auctions", getLiveAuctions);
router.get("/upcoming-auctions", getUpcomingAuctions);

// Seller/Admin — their auctions + user bids
router.get("/user-auctions", protect, authorize("seller", "admin"), getSellerAuctions);
router.get("/user-bids", protect, getUserBidsAuctions);

// Frontend fetch-all (via POST filter)
router.post("/", listAuctions);

// Create, update, status, payment
router.post("/create-auction", protect, authorize("seller", "admin"), upload.single("image"), createAuction);
router.post("/:id/status", protect, authorize("seller", "admin"), updateAuctionStatus);
router.put("/update/:id", protect, authorize("seller", "admin"), upload.single("image"), updateAuction);
router.put("/update-payment-status/:id", protect, updatePaymentStatus);

// Deletes
router.delete("/delete/:id", protect, authorize("seller", "admin"), deleteAuction);
router.delete("/admin-delete/:id", protect, authorize("admin"), adminDeleteAuction);

// Winner then single auction
router.get("/:id/winner", getWinnerDetail);
router.get("/:id", getAuctionById);

export default router;
