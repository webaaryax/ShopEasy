import express from "express";
import {
  deleteSubscriber,
  getNewsletterSubscribers,
  sendNewsletterToAll,
  subscribeNewsletter,
  unsubscribeNewsletter,
} from "../controllers/newsletterController.js";
import { admin, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/subscribe", subscribeNewsletter);
router.get("/unsubscribe/:token", unsubscribeNewsletter);

router.get("/subscribers", protect, admin, getNewsletterSubscribers);
router.post("/send", protect, admin, sendNewsletterToAll);
router.delete("/subscribers/:id", protect, admin, deleteSubscriber);

export default router;