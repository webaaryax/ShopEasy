import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  BadgePercent,
  CheckCircle2,
  Loader2,
  Save,
  Tag,
  TicketPercent,
} from "lucide-react";
import {
  getCouponByIdApi,
  updateCouponApi,
} from "../../services/couponApi";

const toDateTimeLocal = (value) => {
  if (!value) return "";
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
};

const EditCouponForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    code: "",
    description: "",
    discountType: "percentage",
    discountValue: "",
    minOrderValue: "",
    maxDiscount: "",
    usageLimit: "",
    userUsageLimit: "1",
    startsAt: "",
    expiresAt: "",
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const codePreview = useMemo(() => {
    return formData.code.trim().toUpperCase() || "SAVE20";
  }, [formData.code]);

  const fetchCoupon = async () => {
    try {
      setFetchLoading(true);
      setError("");

      const response = await getCouponByIdApi(id);
      const coupon = response?.data?.coupon;

      if (!coupon) {
        setError("Coupon not found");
        return;
      }

      setFormData({
        code: coupon.code || "",
        description: coupon.description || "",
        discountType: coupon.discountType || "percentage",
        discountValue: coupon.discountValue ?? "",
        minOrderValue: coupon.minOrderValue ?? "",
        maxDiscount: coupon.maxDiscount ?? "",
        usageLimit: coupon.usageLimit ?? "",
        userUsageLimit: coupon.userUsageLimit ?? "1",
        startsAt: toDateTimeLocal(coupon.startsAt),
        expiresAt: toDateTimeLocal(coupon.expiresAt),
        isActive: coupon.isActive ?? true,
      });
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load coupon"
      );
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupon();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setError("");
    setMessage("");

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    if (!formData.code.trim()) return "Coupon code is required";
    if (!formData.discountType) return "Discount type is required";

    if (!formData.discountValue || Number(formData.discountValue) <= 0) {
      return "Valid discount value is required";
    }

    if (
      formData.discountType === "percentage" &&
      Number(formData.discountValue) > 100
    ) {
      return "Percentage discount cannot be greater than 100";
    }

    if (!formData.expiresAt) return "Expiry date is required";

    if (
      formData.startsAt &&
      formData.expiresAt &&
      new Date(formData.startsAt) > new Date(formData.expiresAt)
    ) {
      return "Start date cannot be greater than expiry date";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      const payload = {
        code: formData.code.trim().toUpperCase(),
        description: formData.description,
        discountType: formData.discountType,
        discountValue: Number(formData.discountValue),
        minOrderValue: Number(formData.minOrderValue) || 0,
        maxDiscount: Number(formData.maxDiscount) || 0,
        usageLimit: Number(formData.usageLimit) || 0,
        userUsageLimit: Number(formData.userUsageLimit) || 1,
        startsAt: formData.startsAt || null,
        expiresAt: formData.expiresAt,
        isActive: formData.isActive,
      };

      const response = await updateCouponApi(id, payload);

      if (response?.data?.success) {
        setMessage("Coupon updated successfully");

        setTimeout(() => {
          navigate("/admin/coupons");
        }, 1000);
      } else {
        setError(response?.data?.message || "Failed to update coupon");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while updating coupon"
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
        <div className="flex items-center gap-3 text-gray-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading coupon details...
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        {(error || message) && (
          <div
            className={`rounded-2xl border p-4 shadow-sm ${
              error
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-green-200 bg-green-50 text-green-700"
            }`}
          >
            <div className="flex items-start gap-3">
              {error ? (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <p className="text-sm font-medium">{error || message}</p>
            </div>
          </div>
        )}

        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-gray-100 p-3">
              <TicketPercent className="h-5 w-5 text-gray-700" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Coupon Details
              </h2>
              <p className="text-sm text-gray-500">
                Coupon ki details aur rules yahan update karo.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <InputField
              label="Coupon Code"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="SAVE20"
              required
              className="uppercase"
            />

            <InputField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Festival offer / special offer"
            />

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Discount Type <span className="text-red-500">*</span>
              </label>
              <select
                name="discountType"
                value={formData.discountType}
                onChange={handleChange}
                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
              >
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed</option>
              </select>
            </div>

            <InputField
              label={
                formData.discountType === "percentage"
                  ? "Discount Value (%)"
                  : "Discount Value (₹)"
              }
              name="discountValue"
              type="number"
              value={formData.discountValue}
              onChange={handleChange}
              placeholder="Enter discount value"
              required
            />

            <InputField
              label="Minimum Order Value (₹)"
              name="minOrderValue"
              type="number"
              value={formData.minOrderValue}
              onChange={handleChange}
              placeholder="0"
            />

            <InputField
              label="Maximum Discount (₹)"
              name="maxDiscount"
              type="number"
              value={formData.maxDiscount}
              onChange={handleChange}
              placeholder="0"
            />

            <InputField
              label="Total Usage Limit"
              name="usageLimit"
              type="number"
              value={formData.usageLimit}
              onChange={handleChange}
              placeholder="0 = unlimited"
            />

            <InputField
              label="Per User Usage Limit"
              name="userUsageLimit"
              type="number"
              value={formData.userUsageLimit}
              onChange={handleChange}
              placeholder="1"
            />

            <InputField
              label="Starts At"
              name="startsAt"
              type="datetime-local"
              value={formData.startsAt}
              onChange={handleChange}
            />

            <InputField
              label="Expires At"
              name="expiresAt"
              type="datetime-local"
              value={formData.expiresAt}
              onChange={handleChange}
              required
            />
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="sticky top-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-gray-100 p-3">
              <Tag className="h-5 w-5 text-gray-700" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Publish Settings
              </h2>
              <p className="text-sm text-gray-500">
                Coupon status aur quick preview.
              </p>
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
            <span className="text-sm font-semibold text-gray-700">
              Active Coupon
            </span>
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
              className="h-4 w-4 rounded border-gray-300"
            />
          </label>

          <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <div className="flex items-center gap-2">
              <BadgePercent className="h-4 w-4 text-gray-700" />
              <h3 className="text-sm font-semibold text-gray-800">
                Quick Preview
              </h3>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium text-gray-800">Code:</span>{" "}
                {codePreview}
              </p>
              <p>
                <span className="font-medium text-gray-800">Type:</span>{" "}
                {formData.discountType}
              </p>
              <p>
                <span className="font-medium text-gray-800">Discount:</span>{" "}
                {formData.discountValue || 0}
                {formData.discountType === "percentage" ? "%" : " ₹"}
              </p>
              <p>
                <span className="font-medium text-gray-800">Min Order:</span> ₹
                {formData.minOrderValue || 0}
              </p>
              <p>
                <span className="font-medium text-gray-800">Status:</span>{" "}
                {formData.isActive ? "Active" : "Inactive"}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Updating Coupon...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Update Coupon
                </>
              )}
            </button>

            <Link
              to="/admin/coupons"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Coupons
            </Link>
          </div>
        </section>
      </div>
    </form>
  );
};

export default EditCouponForm;

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  className = "",
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100 ${className}`}
      />
    </div>
  );
};