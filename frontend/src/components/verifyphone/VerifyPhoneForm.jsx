import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Smartphone,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  RefreshCcw,
} from "lucide-react";
import {
  sendPhoneVerificationCodeApi,
  verifyPhoneCodeApi,
} from "../../services/verificationApi.js";

const VerifyPhoneForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (location.state?.phone) {
      setPhone(location.state.phone);
      return;
    }

    const savedUser = localStorage.getItem("userInfo");
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser?.phone) {
          setPhone(parsedUser.phone);
        }
      } catch (error) {
        console.error("Invalid userInfo in localStorage");
      }
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!code.trim()) {
      setFieldError("Verification code is required");
      return;
    }

    if (code.trim().length !== 6) {
      setFieldError("Verification code must be 6 digits");
      return;
    }

    try {
      setLoading(true);
      setFieldError("");
      setSuccessMessage("");

      const data = await verifyPhoneCodeApi({
        code: code.trim(),
      });

      if (data?.success) {
        if (data?.user) {
          localStorage.setItem("userInfo", JSON.stringify(data.user));
        }

        setSuccessMessage(data.message || "Phone number verified successfully");

        setTimeout(() => {
          navigate("/profile");
        }, 1200);
      } else {
        setFieldError(data?.message || "Phone verification failed");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while verifying phone number"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      setResending(true);
      setFieldError("");
      setSuccessMessage("");

      const data = await sendPhoneVerificationCodeApi();

      if (data?.success) {
        setSuccessMessage(data.message || "Verification code resent successfully");
      } else {
        setFieldError(data?.message || "Failed to resend verification code");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to resend verification code"
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Phone Verification</h2>
        <p className="mt-1 text-sm text-slate-300">
          Phone number par bheja gaya 6-digit code enter karo.
        </p>
      </div>

      {fieldError ? (
        <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {fieldError}
        </div>
      ) : null}

      {successMessage ? (
        <div className="mb-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <div className="flex items-start gap-2">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <span>{successMessage}</span>
          </div>
        </div>
      ) : null}

      <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
        <label className="mb-2 block text-sm font-medium text-slate-200">
          Registered Phone Number
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Smartphone size={18} />
          </span>
          <input
            type="text"
            value={phone}
            readOnly
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-slate-300 outline-none"
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Verification Code
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <ShieldCheck size={18} />
            </span>
            <input
              type="text"
              name="code"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
                setFieldError("");
                setSuccessMessage("");
              }}
              placeholder="Enter 6-digit code"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 tracking-[0.35em] text-white outline-none transition placeholder:tracking-normal placeholder:text-slate-400 focus:border-blue-500 focus:bg-white/10"
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Code 10 minutes tak valid rahega.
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
              Verifying...
            </>
          ) : (
            <>
              <ShieldCheck size={18} />
              Verify Phone
            </>
          )}
        </button>

        <button
          type="button"
          disabled={resending}
          onClick={handleResendCode}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {resending ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Resending...
            </>
          ) : (
            <>
              <RefreshCcw size={18} />
              Resend Code
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-300">
        Back to{" "}
        <Link
          to="/profile"
          className="font-semibold text-blue-400 transition hover:text-blue-300"
        >
          Profile
        </Link>
      </div>
    </div>
  );
};

export default VerifyPhoneForm;