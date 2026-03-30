import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Save,
  Loader2,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import { getProfileApi, updateProfileApi } from "../../services/userApi.js";
import {
  sendEmailVerificationCodeApi,
  sendPhoneVerificationCodeApi,
} from "../../services/verificationApi.js";

const ProfileForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    isEmailVerified: false,
    isPhoneVerified: false,
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [sendingEmailCode, setSendingEmailCode] = useState(false);
  const [sendingPhoneCode, setSendingPhoneCode] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setFieldError("");

      const data = await getProfileApi();

      if (data?.success && data?.user) {
        setFormData({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          isEmailVerified: Boolean(data.user.isEmailVerified),
          isPhoneVerified: Boolean(data.user.isPhoneVerified),
        });
      } else {
        setFieldError("Failed to load profile");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to fetch profile"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFieldError("");
    setSuccessMessage("");
    setFormData((prev) => ({
      ...prev,
      name: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();

    if (!trimmedName) {
      setFieldError("Name is required");
      return;
    }

    if (trimmedName.length < 2) {
      setFieldError("Name must be at least 2 characters");
      return;
    }

    try {
      setUpdating(true);
      setFieldError("");
      setSuccessMessage("");

      const data = await updateProfileApi({
        name: trimmedName,
      });

      if (data?.success && data?.user) {
        const updatedUser = {
          _id: data.user._id,
          name: data.user.name || trimmedName,
          email: data.user.email || formData.email,
          phone: data.user.phone || formData.phone,
          role: data.user.role,
          isEmailVerified: Boolean(data.user.isEmailVerified),
          isPhoneVerified: Boolean(data.user.isPhoneVerified),
        };

        setFormData({
          name: updatedUser.name,
          email: updatedUser.email,
          phone: updatedUser.phone,
          isEmailVerified: updatedUser.isEmailVerified,
          isPhoneVerified: updatedUser.isPhoneVerified,
        });

        localStorage.setItem("userInfo", JSON.stringify(updatedUser));
        setSuccessMessage(data.message || "Profile updated successfully");
      } else {
        setFieldError(data?.message || "Profile update failed");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong while updating profile"
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleEmailVerifyClick = async () => {
    if (formData.isEmailVerified) return;

    try {
      setSendingEmailCode(true);
      setFieldError("");
      setSuccessMessage("");

      const data = await sendEmailVerificationCodeApi();

      if (data?.success) {
        setSuccessMessage(data.message || "Verification code sent to email");

        navigate("/verify-email", {
          state: {
            email: formData.email,
          },
        });
      } else {
        setFieldError(data?.message || "Failed to send email verification code");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to send email verification code"
      );
    } finally {
      setSendingEmailCode(false);
    }
  };

  const handlePhoneVerifyClick = async () => {
    if (formData.isPhoneVerified) return;

    try {
      setSendingPhoneCode(true);
      setFieldError("");
      setSuccessMessage("");

      const data = await sendPhoneVerificationCodeApi();

      if (data?.success) {
        setSuccessMessage(data.message || "Verification code sent to phone");

        navigate("/verify-phone", {
          state: {
            phone: formData.phone,
          },
        });
      } else {
        setFieldError(data?.message || "Failed to send phone verification code");
      }
    } catch (error) {
      setFieldError(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to send phone verification code"
      );
    } finally {
      setSendingPhoneCode(false);
    }
  };

  if (loading) {
    return (
      <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-8">
        <div className="flex items-center justify-center gap-3 py-16 text-slate-300">
          <Loader2 size={22} className="animate-spin" />
          <span>Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Profile Details</h2>
          <p className="mt-1 text-sm text-slate-300">
            Name update kar sakte ho. Email aur phone read-only rahenge.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
          Secure user account settings
        </div>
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

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Full Name
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <User size={18} />
            </span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white/10"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Email Address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Mail size={18} />
              </span>
              <input
                type="email"
                value={formData.email}
                readOnly
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-slate-300 outline-none"
              />
            </div>

            <button
              type="button"
              disabled={formData.isEmailVerified || sendingEmailCode}
              onClick={handleEmailVerifyClick}
              className={`h-12 min-w-[130px] rounded-2xl px-5 text-sm font-semibold transition ${
                formData.isEmailVerified
                  ? "cursor-not-allowed border border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                  : sendingEmailCode
                  ? "cursor-not-allowed bg-blue-600/70 text-white"
                  : "bg-blue-600 text-white hover:bg-blue-500"
              }`}
            >
              {formData.isEmailVerified
                ? "Verified"
                : sendingEmailCode
                ? "Sending..."
                : "Verify"}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Phone Number
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Phone size={18} />
              </span>
              <input
                type="text"
                value={formData.phone}
                readOnly
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-slate-300 outline-none"
              />
            </div>

            <button
              type="button"
              disabled={formData.isPhoneVerified || sendingPhoneCode}
              onClick={handlePhoneVerifyClick}
              className={`h-12 min-w-[130px] rounded-2xl px-5 text-sm font-semibold transition ${
                formData.isPhoneVerified
                  ? "cursor-not-allowed border border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                  : sendingPhoneCode
                  ? "cursor-not-allowed bg-blue-600/70 text-white"
                  : "bg-blue-600 text-white hover:bg-blue-500"
              }`}
            >
              {formData.isPhoneVerified
                ? "Verified"
                : sendingPhoneCode
                ? "Sending..."
                : "Verify"}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/15 bg-amber-500/10 p-4 text-sm text-amber-200">
          <div className="flex items-start gap-3">
            <ShieldAlert size={18} className="mt-0.5 shrink-0" />
            <p>
              Email aur phone number editable nahi rakhe gaye hain. Verify button
              par click karne par code send hoga aur aap verification page par
              redirect ho jaoge.
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={updating}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {updating ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;