import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  sendEmailVerificationCode,
  verifyEmailCode,
  sendPhoneVerificationCode,
  verifyPhoneCode,
} from "../controllers/verificationController.js";

const router = express.Router();

router.post("/email/send-code", protect, sendEmailVerificationCode);
router.post("/email/verify-code", protect, verifyEmailCode);

router.post("/phone/send-code", protect, sendPhoneVerificationCode);
router.post("/phone/verify-code", protect, verifyPhoneCode);
export default router;