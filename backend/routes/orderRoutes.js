import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createOrder, notifyAdmin, listOrders } from "../controllers/orderController.js";
import { createOrderLimiter, notifyAdminLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/", protect, createOrderLimiter, createOrder);
router.post("/notify-admin", protect, notifyAdminLimiter, notifyAdmin);
router.get("/", protect, listOrders);

export default router;