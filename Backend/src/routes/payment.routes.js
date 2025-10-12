import { Router } from "express";
import { verifyPayment } from "../controllers/payment.controller.js";
import { protect } from "../middlewares/auth.js";

const router = Router();

router.post("/verify", protect, verifyPayment);

export default router;
