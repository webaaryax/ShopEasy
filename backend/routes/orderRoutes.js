import express from "express";
import {
  cancelMyOrder,
  createOrder,
  getMyOrders,
  getOrderById,
  getOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { admin, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders);
router.get("/", protect, admin, getOrders);

router.get("/:id", protect, getOrderById);
router.put("/:id/cancel", protect, cancelMyOrder);
router.put("/:id/status", protect, admin, updateOrderStatus);

export default router;