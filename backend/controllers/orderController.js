import Order from "../models/Order.js";
import Payment from "../models/Payment.js";
import Product from "../models/Product.js";
import Coupon from "../models/Coupon.js";
import asyncHandler from "../utils/asyncHandler.js";
import { decreaseOrderStock, restoreOrderStock } from "../utils/orderHelpers.js";

/* helper */
const validateAndPrepareItems = async (orderItems = []) => {
  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    throw new Error("Order items are required");
  }

  const preparedItems = [];

  for (const item of orderItems) {
    const product = await Product.findById(item.product);

    if (!product) {
      throw new Error("One or more products not found");
    }

    if (!product.isActive) {
      throw new Error(`${product.name} is inactive`);
    }

    if (product.stock < Number(item.quantity)) {
      throw new Error(`${product.name} is out of stock or insufficient stock`);
    }

    preparedItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || "",
      quantity: Number(item.quantity),
      price:
        product.salePrice && product.salePrice > 0
          ? product.salePrice
          : product.price,
    });
  }

  return preparedItems;
};

const applyCouponUsage = async ({ couponCode, userId }) => {
  if (!couponCode) return;

  const coupon = await Coupon.findOne({ code: couponCode.trim().toUpperCase() });
  if (!coupon) return;

  coupon.usedCount += 1;

  const existingUsage = coupon.usedBy.find(
    (item) => item.user.toString() === userId.toString()
  );

  if (existingUsage) {
    existingUsage.count += 1;
  } else {
    coupon.usedBy.push({
      user: userId,
      count: 1,
    });
  }

  await coupon.save();
};

/* =========================
   @desc    Create COD order
   @route   POST /api/orders
   @access  Private
========================= */
export const createOrder = asyncHandler(async (req, res) => {
  const {
    orderItems,
    billingAddress,
    shippingAddress,
    deliveryMethod = "standard",
    paymentMethod,
    itemsPrice,
    shippingPrice = 0,
    discountPrice = 0,
    totalPrice,
    couponCode = "",
  } = req.body;

  if (!billingAddress || !shippingAddress) {
    res.status(400);
    throw new Error("Billing and shipping addresses are required");
  }

  if (!paymentMethod || !["cod", "razorpay"].includes(paymentMethod)) {
    res.status(400);
    throw new Error("Valid payment method is required");
  }

  if (paymentMethod !== "cod") {
    res.status(400);
    throw new Error("Use payment API for Razorpay orders");
  }

  const preparedItems = await validateAndPrepareItems(orderItems);

  const order = await Order.create({
    user: req.user._id,
    orderItems: preparedItems,
    billingAddress,
    shippingAddress,
    deliveryMethod,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    discountPrice,
    totalPrice,
    couponCode,
    orderStatus: "confirmed",
    isPaid: false,
    isDelivered: false,
  });

  await decreaseOrderStock(preparedItems);

  order.stockAdjusted = true;
  await order.save();

  await Payment.create({
    user: req.user._id,
    order: order._id,
    paymentMethod: "cod",
    amount: totalPrice,
    currency: "INR",
    status: "pending",
    notes: {
      orderType: "cash_on_delivery",
    },
  });

  if (couponCode) {
    await applyCouponUsage({ couponCode, userId: req.user._id });
  }

  res.status(201).json({
    success: true,
    message: "COD order created successfully",
    order,
  });
});

/* =========================
   @desc    Get my orders
   @route   GET /api/orders/my-orders
   @access  Private
========================= */
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate("orderItems.product", "name slug images");

  res.json({
    success: true,
    orders,
  });
});

/* =========================
   @desc    Get order by id
   @route   GET /api/orders/:id
   @access  Private
========================= */
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("orderItems.product", "name slug images");

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  const isOwner = order.user._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error("Not authorized to view this order");
  }

  res.json({
    success: true,
    order,
  });
});

/* =========================
   @desc    Get all orders admin
   @route   GET /api/orders
   @access  Private/Admin
========================= */
export const getOrders = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const totalOrders = await Order.countDocuments();
  const orders = await Order.find({})
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    orders,
    page,
    pages: Math.ceil(totalOrders / limit),
    totalOrders,
  });
});

/* =========================
   @desc    Update order status
   @route   PUT /api/orders/:id/status
   @access  Private/Admin
========================= */
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus, cancellationReason = "" } = req.body;

  const allowedStatuses = [
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ];

  if (!allowedStatuses.includes(orderStatus)) {
    res.status(400);
    throw new Error("Invalid order status");
  }

  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  const previousStatus = order.orderStatus;
  order.orderStatus = orderStatus;

  if (orderStatus === "delivered") {
    order.isDelivered = true;
    order.deliveredAt = new Date();

    if (order.paymentMethod === "cod" && !order.isPaid) {
      order.isPaid = true;
      order.paidAt = new Date();

      order.paymentResult = {
        ...order.paymentResult,
        status: "paid",
        paidAt: new Date(),
      };

      const payment = await Payment.findOne({ order: order._id });
      if (payment) {
        payment.status = "paid";
        payment.paidAt = new Date();
        await payment.save();
      }
    }
  }

  if (orderStatus === "cancelled" && previousStatus !== "cancelled") {
    if (order.stockAdjusted && !order.stockRestored) {
      await restoreOrderStock(order.orderItems);
      order.stockRestored = true;
    }

    order.isDelivered = false;
    order.deliveredAt = null;
    order.cancellationReason = cancellationReason;
  }

  const updatedOrder = await order.save();

  res.json({
    success: true,
    message: "Order status updated successfully",
    order: updatedOrder,
  });
});

/* =========================
   @desc    Cancel my order
   @route   PUT /api/orders/:id/cancel
   @access  Private
========================= */
export const cancelMyOrder = asyncHandler(async (req, res) => {
  const { reason = "" } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to cancel this order");
  }

  if (["shipped", "delivered", "cancelled"].includes(order.orderStatus)) {
    res.status(400);
    throw new Error("This order cannot be cancelled now");
  }

  order.orderStatus = "cancelled";
  order.cancellationReason = reason;

  if (order.stockAdjusted && !order.stockRestored) {
    await restoreOrderStock(order.orderItems);
    order.stockRestored = true;
  }

  await order.save();

  res.json({
    success: true,
    message: "Order cancelled successfully",
    order,
  });
});