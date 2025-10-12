import { Router } from "express";
import {
  getAllCategories, createCategory, getSingleCategory,
  updateCategory, deleteCategory, getCategoriesMoreDetail, getTopCategories
} from "../controllers/productCategory.controller.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllCategories);
router.post("/", protect, authorize("admin"), createCategory);
router.get("/detail", protect, authorize("admin"), getCategoriesMoreDetail);
router.get("/top", protect, authorize("admin"), getTopCategories);

router.get("/:id", getSingleCategory);
router.put("/:id", protect, authorize("admin"), updateCategory);
router.delete("/:id", protect, authorize("admin"), deleteCategory);

export default router;
