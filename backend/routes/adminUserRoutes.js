import express from "express";
import {
  getAllUsersForAdmin,
  toggleBlockUser,
  togglePromoteUser,
} from "../controllers/adminUserController.js";
import { protect,  admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getAllUsersForAdmin);
router.put("/:id/toggle-block", protect, admin, toggleBlockUser);
router.put("/:id/toggle-role", protect, admin, togglePromoteUser);

export default router;