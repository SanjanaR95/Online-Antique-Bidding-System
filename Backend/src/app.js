import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import userRoutes from "./routes/user.routes.js";
import auctionRoutes from "./routes/auction.routes.js";
import bidRoutes from "./routes/bid.routes.js";
import categoryRoutes from "./routes/productCategory.routes.js";
import cityRoutes from "./routes/city.routes.js";
import notificationRoutes from "./routes/notification.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import paymentRoutes from "./routes/payment.routes.js";

import { notFound, errorHandler } from "./middlewares/errorHandler.js";

export const app = express();

// CORS — make sure CORS_ORIGIN in .env matches your frontend URL
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// Core middlewares
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ ok: true });
});

// Mount API (keep these paths exactly as used by the frontend)
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auctions", auctionRoutes);
app.use("/api/v1/bids", bidRoutes);
app.use("/api/v1/product-categories", categoryRoutes);
app.use("/api/v1/cities", cityRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use("/api/v1/payments", paymentRoutes);

// 404 + error handler
app.use(notFound);
app.use(errorHandler);
