import React, { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Tag, TicketPercent, XCircle } from "lucide-react";
import { applyCouponApi, getCouponsApi } from "../../services/couponApi";
import { useCart } from "../../context/CartContext";

const PromoCode = ({ cartTotal = 0 }) => {
  const { appliedCoupon, applyCoupon, removeCoupon } = useCart();

  const [code, setCode] = useState("");
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [couponsLoading, setCouponsLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchCoupons = async () => {
    try {
      setCouponsLoading(true);
      const response = await getCouponsApi();

      if (response?.data?.success) {
        setCoupons(response.data.coupons || []);
      }
    } catch (err) {
      console.error("Failed to fetch coupons", err);
    } finally {
      setCouponsLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleApplyCoupon = async (couponCode) => {
    if (!couponCode.trim()) {
      setError("Please enter promo code");
      setSuccessMessage("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccessMessage("");

      const response = await applyCouponApi({
        code: couponCode.trim().toUpperCase(),
        cartTotal,
      });

      if (response?.data?.success) {
        applyCoupon(response.data);
        setCode(couponCode.trim().toUpperCase());
        setSuccessMessage(response.data.message || "Coupon applied successfully");
      } else {
        setError("Failed to apply coupon");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while applying coupon"
      );
      setSuccessMessage("");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleApplyCoupon(code);
  };

  const handleRemove = () => {
    setCode("");
    setError("");
    setSuccessMessage("");
    removeCoupon();
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-gray-100 p-3">
          <Tag className="h-5 w-5 text-gray-700" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Promo Code</h3>
          <p className="mt-1 text-sm text-gray-500">
            Available coupons par click karo ya code manually apply karo.
          </p>
        </div>
      </div>

      {appliedCoupon?.coupon?.code ? (
        <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm font-semibold text-green-700">
                  Coupon Applied: {appliedCoupon.coupon.code}
                </p>
                <p className="mt-1 text-xs text-green-700">
                  Discount: ₹{appliedCoupon.discountAmount}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRemove}
              className="rounded-xl border border-green-200 bg-white px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-100"
            >
              Remove
            </button>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Enter Promo Code
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="SAVE20"
              className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm uppercase outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Applying...
                </>
              ) : (
                "Apply"
              )}
            </button>
          </div>
        </div>

        {error ? (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        {successMessage ? (
          <div className="flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        ) : null}
      </form>

      <div className="mt-6">
        <h4 className="mb-3 text-sm font-bold text-gray-900">Available Coupons</h4>

        {couponsLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="h-20 animate-pulse rounded-2xl bg-gray-100" />
            ))}
          </div>
        ) : !coupons.length ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-500">
            No active coupons available.
          </div>
        ) : (
          <div className="space-y-3">
            {coupons.map((coupon) => (
              <button
                key={coupon._id}
                type="button"
                onClick={() => handleApplyCoupon(coupon.code)}
                disabled={loading}
                className="flex w-full items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-left transition hover:border-gray-300 hover:bg-white"
              >
                <div className="rounded-2xl bg-white p-3 text-gray-700 shadow-sm">
                  <TicketPercent className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-bold uppercase text-white">
                      {coupon.code}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {coupon.discountType === "percentage"
                        ? `${coupon.discountValue}% OFF`
                        : `₹${coupon.discountValue} OFF`}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-600">
                    {coupon.description || "Special coupon offer"}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Min order: ₹{coupon.minOrderValue || 0}
                    {coupon.maxDiscount > 0 ? ` • Max discount: ₹${coupon.maxDiscount}` : ""}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PromoCode;