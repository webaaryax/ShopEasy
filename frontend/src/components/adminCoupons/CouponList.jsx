import React from "react";
import { Link } from "react-router-dom";
import {
  Pencil,
  Trash2,
  TicketPercent,
  BadgePercent,
  IndianRupee,
  CalendarDays,
  Ban,
  CheckCircle2,
} from "lucide-react";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleString();
};

const CouponList = ({ coupons = [], loading = false, onDelete }) => {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="animate-pulse p-6">
          <div className="mb-4 h-6 w-48 rounded bg-gray-200" />
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-16 rounded-xl bg-gray-100" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!coupons.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
          <TicketPercent className="h-8 w-8 text-gray-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">No coupons found</h3>
        <p className="mt-2 text-sm text-gray-500">
          Search ya filter change karke dobara try karo.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Coupon
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Discount
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Order Rules
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Usage
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Expiry
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Status
              </th>
              <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {coupons.map((coupon) => (
              <tr key={coupon._id} className="hover:bg-gray-50/70">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-gray-100">
                      <TicketPercent className="h-6 w-6 text-gray-600" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold uppercase tracking-wide text-gray-900">
                        {coupon.code}
                      </h3>
                      <p className="mt-1 truncate text-xs text-gray-500">
                        {coupon.description || "No description"}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4">
                  <div className="text-sm font-semibold text-gray-900">
                    {coupon.discountType === "percentage" ? (
                      <span className="inline-flex items-center gap-1">
                        <BadgePercent className="h-4 w-4" />
                        {coupon.discountValue}% OFF
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <IndianRupee className="h-4 w-4" />
                        {coupon.discountValue} OFF
                      </span>
                    )}
                  </div>

                  <div className="mt-1 text-xs text-gray-500">
                    Max Discount: ₹{coupon.maxDiscount || 0}
                  </div>
                </td>

                <td className="px-5 py-4">
                  <div className="text-sm font-medium text-gray-800">
                    Min Order: ₹{coupon.minOrderValue || 0}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    Per User: {coupon.userUsageLimit || 1}
                  </div>
                </td>

                <td className="px-5 py-4">
                  <div className="text-sm font-medium text-gray-800">
                    Used: {coupon.usedCount || 0}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    Limit: {coupon.usageLimit === 0 ? "Unlimited" : coupon.usageLimit}
                  </div>
                </td>

                <td className="px-5 py-4">
                  <div className="inline-flex items-center gap-2 text-sm text-gray-800">
                    <CalendarDays className="h-4 w-4 text-gray-500" />
                    {formatDate(coupon.expiresAt)}
                  </div>
                </td>

                <td className="px-5 py-4">
                  {coupon.isActive ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                      <Ban className="h-3.5 w-3.5" />
                      Inactive
                    </span>
                  )}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/admin/coupon/edit/${coupon._id}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                      title="Edit coupon"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onDelete(coupon)}
                      className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
                      title="Delete coupon"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CouponList;