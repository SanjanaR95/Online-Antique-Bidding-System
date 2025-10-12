import { Router } from "express";
import { getCartItems, deleteCartItem } from "../controllers/cart.controller.js";
import { protect } from "../middlewares/auth.js";

const router = Router();

router.get("/", protect, getCartItems);
router.delete("/:id", protect, deleteCartItem);

export default router;
