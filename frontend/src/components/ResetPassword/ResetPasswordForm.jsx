import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff, KeyRound, Loader2, CheckCircle2 } from "lucide-react";
import { resetPasswordWithOtpApi } from "../../services/authApi.js";

const ResetPasswordForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [resetMeta, setResetMeta] = useState({
    email: "",
    otp: "",
  });

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stateData = location.state;
    const storedData = sessionStorage.getItem("resetPasswordOtpData");

    if (stateData?.email && stateData?.otp) {
      setResetMeta({
        email: stateData.email,
        otp: stateData.otp,
      });
      return;
    }

    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);

        if (parsedData?.email && parsedData?.otp) {
          setResetMeta({
            email: parsedData.email,
            otp: parsedData.otp,
          });
          return;
        }
      } catch (error) {
        sessionStorage.removeItem("resetPasswordOtpData");
      }
    }

    navigate("/forgot-password");
  }, [location.state, navigate]);

  const handleChange = (e) => {
    setFieldError("");
    setSuccessMessage("");
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    if (!formData.password || !formData.confirmPassword) {
      return "Password and confirm password are required";
    }

    if (formData.password.length < 6) {
      return "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      return "Password and confirm password do not match";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationMessage = validateForm();
    if (validationMessage) {
      setFieldError(validationMessage);
      return;
    }

    try {
      setLoading(true);
      setFieldError("");
      setSuccessMessage("");

      const data = await resetPasswordWithOtpApi({
        email: resetMeta.email,
        otp: resetMeta.otp,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      if (data?.success) {
        sessionStorage.removeItem("resetPasswordOtpData");
        setSuccessMessage(data.message || "Password reset successfully");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setFieldError(data?.message || "Password reset failed");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while resetting password"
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

      {successMessage ? (
        <div className="mb-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <div className="flex items-start gap-2">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <span>{successMessage}</span>
          </div>
        </div>
      ) : null}

      <div className="mb-5 rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Verified account
        </p>
        <p className="mt-2 break-all text-sm text-slate-200">
          {resetMeta.email || "Loading..."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            New Password
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Lock size={18} />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter new password"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-12 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Confirm Password
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <KeyRound size={18} />
            </span>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-12 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white/10"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/10 p-4 text-sm text-emerald-200">
          Password kam se kam 6 characters ka rakho. Strong password ke liye
          letters, numbers aur special characters use karo.
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Resetting Password...
            </>
          ) : (
            <>
              <Lock size={18} />
              Reset Password
            </>
          )}
        </button>
      </form>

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

export default ResetPasswordForm;