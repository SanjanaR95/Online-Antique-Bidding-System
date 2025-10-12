import { Router } from "express";
import { getAllCities, getTopCitiesByUser } from "../controllers/city.controller.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

router.get("/", getAllCities);
router.get("/users/top-cities", protect, authorize("admin"), getTopCitiesByUser);

export default router;
