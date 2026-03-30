import express from "express";
import {
  createContactMessage,
  deleteContactMessage,
  getContactMessageById,
  getContactMessages,
  replyToContactMessage,
} from "../controllers/contactController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", createContactMessage);

router.get("/", protect, admin, getContactMessages);
router.get("/:id", protect, admin, getContactMessageById);
router.post("/:id/reply", protect, admin, replyToContactMessage);
router.delete("/:id", protect, admin, deleteContactMessage);

export default router;