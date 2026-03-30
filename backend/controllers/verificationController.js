import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";
import sendSms from "../utils/sendSms.js";

const generateCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendEmailVerificationCode = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    const code = generateCode();

    user.emailVerificationCode = code;
    user.emailVerificationCodeExpire = new Date(Date.now() + 10 * 60 * 1000);

    await user.save();

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #0f172a; margin-bottom: 16px;">Verify Your Email</h2>
        <p style="color: #334155; font-size: 15px;">Hello ${user.name},</p>
        <p style="color: #334155; font-size: 15px;">
          Your email verification code is:
        </p>
        <div style="font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #2563eb; margin: 24px 0;">
          ${code}
        </div>
        <p style="color: #334155; font-size: 15px;">
          This code is valid for <strong>10 minutes</strong>.
        </p>
        <p style="color: #64748b; font-size: 14px;">
          If you did not request this, please ignore this email.
        </p>
      </div>
    `;

    await sendEmail({
      to: user.email,
      subject: "Email Verification Code",
      html,
    });

    return res.status(200).json({
      success: true,
      message: "Verification code sent to your email",
      email: user.email,
      expiresInMinutes: 10,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyEmailCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Verification code is required",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    if (!user.emailVerificationCode || !user.emailVerificationCodeExpire) {
      return res.status(400).json({
        success: false,
        message: "No verification code found. Please resend code",
      });
    }

    if (new Date() > user.emailVerificationCodeExpire) {
      return res.status(400).json({
        success: false,
        message: "Verification code has expired",
      });
    }

    if (user.emailVerificationCode !== code.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification code",
      });
    }

    user.isEmailVerified = true;
    user.emailVerificationCode = "";
    user.emailVerificationCodeExpire = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ================= PHONE =================
export const sendPhoneVerificationCode = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isPhoneVerified) {
      return res.status(400).json({
        success: false,
        message: "Phone number is already verified",
      });
    }

    const code = generateCode();

    user.phoneVerificationCode = code;
    user.phoneVerificationCodeExpire = new Date(Date.now() + 10 * 60 * 1000);

    await user.save();

    // ✅ Twilio SMS send
    await sendSms({
      phone: user.phone,
      message: `Your verification code is ${code}. Valid for 10 minutes.`,
    });

    return res.status(200).json({
      success: true,
      message: "Verification code sent to your phone number",
      phone: user.phone,
      expiresInMinutes: 10,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyPhoneCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Verification code is required",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isPhoneVerified) {
      return res.status(400).json({
        success: false,
        message: "Phone number is already verified",
      });
    }

    if (!user.phoneVerificationCode || !user.phoneVerificationCodeExpire) {
      return res.status(400).json({
        success: false,
        message: "No verification code found. Please resend code",
      });
    }

    if (new Date() > user.phoneVerificationCodeExpire) {
      return res.status(400).json({
        success: false,
        message: "Verification code has expired",
      });
    }

    if (user.phoneVerificationCode !== code.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification code",
      });
    }

    user.isPhoneVerified = true;
    user.phoneVerificationCode = "";
    user.phoneVerificationCodeExpire = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Phone number verified successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};