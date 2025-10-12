import { Router } from "express";
import {
  register,
  login,
  logout,
  currentUser,
  updateProfile,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById,
  getTopSellers,
} from "../controllers/user.controller.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

// Public
router.post("/register", register);
router.post("/login", login);

// Authenticated
router.post("/logout", protect, logout);
router.get("/current-user", protect, currentUser);
router.put("/update-user-profile", protect, updateProfile);

// Admin/Seller utilities that MUST come before '/:id'
router.get("/top-sellers", protect, authorize("admin", "seller"), getTopSellers);

// Admin-only management
router.get("/", protect, authorize("admin"), getAllUsers);
router.put("/update-user/:id", protect, authorize("admin"), updateUserById);
router.get("/:id", protect, authorize("admin"), getUserById);
router.delete("/:id", protect, authorize("admin"), deleteUserById);

export default router;
