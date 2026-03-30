import express from "express";
import {
  getDashboardOverview,
  getLowStockProducts,
  getRecentOrders,
  getSalesChart,
} from "../controllers/dashboardController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/overview", protect, admin, getDashboardOverview);
router.get("/low-stock", protect, admin, getLowStockProducts);
router.get("/recent-orders", protect, admin, getRecentOrders);
router.get("/sales-chart", protect, admin, getSalesChart);

export default router;