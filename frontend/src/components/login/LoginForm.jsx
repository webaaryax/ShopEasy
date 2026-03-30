import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { loginUser } from "../../services/authApi.js";

const LoginForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFieldError("");
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    const { email, password } = formData;

    if (!email || !password) {
      return "Email and password are required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }

    if (password.length < 6) {
      return "Password must be at least 6 characters";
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

      const payload = {
        email: formData.email.trim(),
        password: formData.password,
      };

      const data = await loginUser(payload);

      if (data?.success) {
        if (data?.token) {
          localStorage.setItem("token", data.token);
        }

        if (data?.user) {
          localStorage.setItem("userInfo", JSON.stringify(data.user));
        }

        if (data?.user?.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/");
        }
      } else {
        setFieldError(data?.message || "Login failed");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong during login"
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

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Email Address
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
              placeholder="Enter your email"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white/10"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="block text-sm font-medium text-slate-200">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-blue-400 hover:text-blue-300"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Lock size={18} />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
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

        <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/10 p-4 text-sm text-emerald-200">
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="mt-0.5 shrink-0" />
            <p>
              Login ke baad normal user home page par jayega aur admin directly
              admin dashboard par redirect hoga.
            </p>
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
              Signing In...
            </>
          ) : (
            <>
              <LogIn size={18} />
              Login
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-300">
        Don&apos;t have an account?{" "}
        <Link
          to="/signup"
          className="font-semibold text-blue-400 transition hover:text-blue-300"
        >
          Create account
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;