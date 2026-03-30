import express from "express";
import passport from "../config/passport.js";
import {  loginUser, resetPasswordWithOTP, sendForgotPasswordOTP, signupUser, verifyForgotPasswordOTP } from "../controllers/authController.js";
import {
  socialAuthSuccess,
  socialAuthFailure,
} from "../controllers/authController.js";
const router = express.Router();

// signup route
router.post("/signup", signupUser);
router.post("/login", loginUser);
router.post("/forgot-password/send-otp", sendForgotPasswordOTP);
router.post("/forgot-password/verify-otp", verifyForgotPasswordOTP);
router.post("/forgot-password/reset-password", resetPasswordWithOTP);
/* Google */
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/api/auth/social-failure",
    session: true,
  }),
  socialAuthSuccess
);

/* Facebook */
router.get(
  "/facebook",
  passport.authenticate("facebook", {
    scope: ["email"],
  })
);

router.get(
  "/facebook/callback",
  passport.authenticate("facebook", {
    failureRedirect: "/api/auth/social-failure",
    session: true,
  }),
  socialAuthSuccess
);

router.get("/social-failure", socialAuthFailure);
export default router;