import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ShieldCheck, Loader2 } from "lucide-react";
import {
  sendForgotPasswordOtpApi,
  verifyForgotPasswordOtpApi,
} from "../../services/authApi.js";

const ForgotPasswordForm = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldError, setFieldError] = useState("");

  const handleChange = (e) => {
    setFieldError("");
    setMessage("");
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      return setFieldError("Email is required");
    }

    try {
      setLoading(true);
      setFieldError("");
      setMessage("");

      const data = await sendForgotPasswordOtpApi({
        email: formData.email.trim(),
      });

      if (data?.success) {
        setMessage(data.message || "OTP sent successfully");
        setStep(2);
      } else {
        setFieldError(data?.message || "Failed to send OTP");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message || error?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (!formData.otp) {
      return setFieldError("OTP is required");
    }

    try {
      setLoading(true);
      setFieldError("");
      setMessage("");

      const data = await verifyForgotPasswordOtpApi({
        email: formData.email.trim(),
        otp: formData.otp.trim(),
      });

      if (data?.success) {
        sessionStorage.setItem(
          "resetPasswordOtpData",
          JSON.stringify({
            email: formData.email.trim(),
            otp: formData.otp.trim(),
          })
        );

        navigate("/reset-password", {
          state: {
            email: formData.email.trim(),
            otp: formData.otp.trim(),
          },
        });
      } else {
        setFieldError(data?.message || "OTP verification failed");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message || error?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {fieldError ? (
        <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {fieldError}
        </div>
      ) : null}

      {message ? (
        <div className="mb-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          {message}
        </div>
      ) : null}

      {step === 1 && (
        <form onSubmit={handleSendOtp} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Registered Email Address
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Mail size={18} />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your registered email"
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white/10"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending OTP...
              </>
            ) : (
              <>
                <Mail size={18} />
                Send OTP
              </>
            )}
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              readOnly
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Enter OTP
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <ShieldCheck size={18} />
              </span>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                placeholder="Enter 6-digit OTP"
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white/10"
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              OTP 15 minutes ke andar expire ho jayega.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Verifying OTP...
              </>
            ) : (
              <>
                <ShieldCheck size={18} />
                Verify OTP
              </>
            )}
          </button>
        </form>
      )}

      <div className="mt-6 text-center text-sm text-slate-300">
        Back to{" "}
        <Link
          to="/login"
          className="font-semibold text-blue-400 transition hover:text-blue-300"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;