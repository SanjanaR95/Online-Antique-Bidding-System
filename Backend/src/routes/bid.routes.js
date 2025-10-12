import { Router } from "express";
import {
  placeBid, getAllBidsForAuction, selectAuctionWinner, getAuctionsUserBids
} from "../controllers/bid.controller.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

router.post("/:id", protect, placeBid);
router.get("/get-all-bids/:id", protect, getAllBidsForAuction);
router.get("/:id/winner", protect, authorize("seller", "admin"), selectAuctionWinner);
router.get("/user-bids", protect, getAuctionsUserBids);

export default router;
