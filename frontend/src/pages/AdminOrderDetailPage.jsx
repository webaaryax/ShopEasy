import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  Package,
  Save,
  Truck,
  User,
  XCircle,
} from "lucide-react";
import {
  getOrderByIdApi,
  updateOrderStatusApi,
} from "../services/orderApi";

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusClasses = (status) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-700";
    case "cancelled":
      return "bg-red-100 text-red-700";
    case "shipped":
      return "bg-blue-100 text-blue-700";
    case "processing":
      return "bg-amber-100 text-amber-700";
    case "confirmed":
      return "bg-purple-100 text-purple-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const AdminOrderDetailPage = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [selectedStatus, setSelectedStatus] = useState("");
  const [cancellationReason, setCancellationReason] = useState("");

  const fetchOrder = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getOrderByIdApi(id);
      const data = response?.data;

      if (data?.success) {
        setOrder(data.order);
        setSelectedStatus(data.order.orderStatus || "pending");
        setCancellationReason(data.order.cancellationReason || "");
      } else {
        setError("Failed to load order details");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while fetching order details"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const totalItems = useMemo(() => {
    return (
      order?.orderItems?.reduce((acc, item) => acc + item.quantity, 0) || 0
    );
  }, [order]);

  const handleUpdateStatus = async () => {
    try {
      setStatusLoading(true);
      setError("");
      setMessage("");

      const payload = {
        orderStatus: selectedStatus,
      };

      if (selectedStatus === "cancelled") {
        payload.cancellationReason = cancellationReason;
      }

      const response = await updateOrderStatusApi(id, payload);

      if (response?.data?.success) {
        setMessage("Order status updated successfully");
        await fetchOrder();
      } else {
        setError("Failed to update order status");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while updating order status"
      );
    } finally {
      setStatusLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3 text-gray-600">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading order details...
          </div>
        </div>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-red-200 bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900">Order not found</h2>
          <p className="mt-3 text-sm text-red-600">{error}</p>
          <Link
            to="/admin/orders"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Link
                to="/admin/orders"
                className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Orders
              </Link>

              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Admin Order Detail
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Order ID: <span className="font-medium text-gray-800">{order?._id}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${getStatusClasses(
                  order?.orderStatus
                )}`}
              >
                {order?.orderStatus}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  order?.isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order?.isPaid ? "Paid" : "Unpaid"}
              </span>
            </div>
          </div>
        </div>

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
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <p className="text-sm font-medium">{error || message}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Items" value={String(totalItems)} icon={<Package className="h-5 w-5" />} />
          <StatCard
            title="Total Amount"
            value={`₹${order?.totalPrice || 0}`}
            icon={<CreditCard className="h-5 w-5" />}
          />
          <StatCard
            title="Delivery Method"
            value={order?.deliveryMethod || "standard"}
            icon={<Truck className="h-5 w-5" />}
            capitalize
          />
          <StatCard
            title="Order Date"
            value={formatDate(order?.createdAt)}
            icon={<CalendarDays className="h-5 w-5" />}
          />
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3">
                  <User className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Customer Details</h2>
                  <p className="text-sm text-gray-500">Customer information linked to this order.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoBox label="Customer Name" value={order?.user?.name || "—"} />
                <InfoBox label="Customer Email" value={order?.user?.email || "—"} />
                <InfoBox
                  label="Payment Method"
                  value={order?.paymentMethod || "—"}
                  capitalize
                />
                <InfoBox
                  label="Payment Status"
                  value={order?.isPaid ? "Paid" : "Unpaid"}
                />
              </div>
            </section>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <AddressCard title="Billing Address" address={order?.billingAddress} />
              <AddressCard title="Shipping Address" address={order?.shippingAddress} />
            </section>

            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3">
                  <Package className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Ordered Products</h2>
                  <p className="text-sm text-gray-500">
                    Products included in this order.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {order?.orderItems?.map((item, index) => {
                  const imageUrl =
                    item?.image || item?.product?.images?.[0]?.url || "";

                  return (
                    <div
                      key={`${item?.product?._id || item.name}-${index}`}
                      className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="h-24 w-24 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                            No Image
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-lg font-semibold text-gray-900">
                          {item.name}
                        </h4>
                        <div className="mt-2 flex flex-wrap gap-3 text-sm text-gray-500">
                          <span>Qty: {item.quantity}</span>
                          <span>Price: ₹{item.price}</span>
                        </div>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                          Total
                        </p>
                        <p className="mt-1 text-xl font-bold text-gray-900">
                          ₹{item.quantity * item.price}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">Update Order Status</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Change order status. Delivered hone par COD payment paid ho jayega. Cancelled hone par stock restore hoga.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Order Status
                  </label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {selectedStatus === "cancelled" ? (
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Cancellation Reason
                    </label>
                    <textarea
                      rows={4}
                      value={cancellationReason}
                      onChange={(e) => setCancellationReason(e.target.value)}
                      placeholder="Enter cancellation reason"
                      className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                    />
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={handleUpdateStatus}
                  disabled={statusLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {statusLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Update Status
                    </>
                  )}
                </button>
              </div>
            </section>

            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Payment and pricing breakdown.
                </p>
              </div>

              <div className="space-y-4">
                <PriceRow label="Items Price" value={`₹${order?.itemsPrice || 0}`} />
                <PriceRow
                  label="Shipping Price"
                  value={
                    Number(order?.shippingPrice || 0) === 0
                      ? "Free"
                      : `₹${order?.shippingPrice}`
                  }
                />
                <PriceRow
                  label="Discount"
                  value={
                    Number(order?.discountPrice || 0) > 0
                      ? `- ₹${order?.discountPrice}`
                      : "₹0"
                  }
                  valueClassName="text-red-600"
                />
                <PriceRow
                  label="Coupon Code"
                  value={order?.couponCode || "—"}
                  valueClassName="uppercase"
                />
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-gray-900">
                      ₹{order?.totalPrice || 0}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3">
                  <MapPin className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Status Notes</h2>
                  <p className="text-sm text-gray-500">Current order lifecycle details.</p>
                </div>
              </div>

              <div className="space-y-3">
                <InfoBox label="Created At" value={formatDate(order?.createdAt)} />
                <InfoBox label="Paid At" value={formatDate(order?.paidAt)} />
                <InfoBox label="Delivered At" value={formatDate(order?.deliveredAt)} />
                <InfoBox
                  label="Cancellation Reason"
                  value={order?.cancellationReason || "—"}
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrderDetailPage;

const StatCard = ({ title, value, icon, capitalize = false }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3
            className={`mt-3 text-2xl font-bold tracking-tight text-gray-900 ${
              capitalize ? "capitalize" : ""
            }`}
          >
            {value}
          </h3>
        </div>
        <div className="rounded-2xl bg-gray-100 p-3 text-gray-700">{icon}</div>
      </div>
    </div>
  );
};

const InfoBox = ({ label, value, capitalize = false }) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
        {label}
      </p>
      <p className={`mt-2 text-sm font-semibold text-gray-900 ${capitalize ? "capitalize" : ""}`}>
        {value}
      </p>
    </div>
  );
};

const AddressCard = ({ title, address }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">Address information</p>

      <div className="mt-5 rounded-2xl border border-gray-100 bg-gray-50 p-4">
        <p className="text-base font-semibold text-gray-900">
          {address?.fullName || "—"}
        </p>
        <p className="mt-2 text-sm leading-7 text-gray-600">
          {address?.addressLine1 || "—"}
          {address?.addressLine2 ? `, ${address.addressLine2}` : ""}
          <br />
          {address?.city || "—"}, {address?.state || "—"} -{" "}
          {address?.postalCode || "—"}
          <br />
          {address?.country || "—"}
        </p>
        <p className="mt-3 text-sm text-gray-600">
          {address?.email || "—"}
        </p>
        <p className="mt-1 text-sm text-gray-600">
          {address?.phone || "—"}
        </p>
      </div>
    </div>
  );
};

const PriceRow = ({ label, value, valueClassName = "" }) => {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="font-medium text-gray-500">{label}</span>
      <span className={`font-semibold text-gray-900 ${valueClassName}`}>
        {value}
      </span>
    </div>
  );
};