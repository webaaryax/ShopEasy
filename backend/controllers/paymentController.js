import crypto from "crypto";
import asyncHandler from "../utils/asyncHandler.js";
import razorpay from "../config/razorpay.js";
import Order from "../models/Order.js";
import Payment from "../models/Payment.js";
import Coupon from "../models/Coupon.js";
import Product from "../models/Product.js";
import { decreaseOrderStock } from "../utils/orderHelpers.js";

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
   @desc    Create razorpay order + local order
   @route   POST /api/payments/razorpay/create-order
   @access  Private
========================= */
export const createRazorpayOrder = asyncHandler(async (req, res) => {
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

  if (paymentMethod !== "razorpay") {
    res.status(400);
    throw new Error("Payment method must be razorpay");
  }

  const preparedItems = await validateAndPrepareItems(orderItems);

  const order = await Order.create({
    user: req.user._id,
    orderItems: preparedItems,
    billingAddress,
    shippingAddress,
    deliveryMethod,
    paymentMethod: "razorpay",
    itemsPrice,
    shippingPrice,
    discountPrice,
    totalPrice,
    couponCode,
    orderStatus: "pending",
    isPaid: false,
    isDelivered: false,
  });

  const razorpayOrder = await razorpay.orders.create({
    amount: Math.round(Number(totalPrice) * 100),
    currency: "INR",
    receipt: `receipt_${order._id}`,
    notes: {
      orderId: String(order._id),
      userId: String(req.user._id),
    },
  });

  order.paymentResult = {
    razorpayOrderId: razorpayOrder.id,
    status: "created",
  };
  await order.save();

  await Payment.create({
    user: req.user._id,
    order: order._id,
    paymentMethod: "razorpay",
    amount: totalPrice,
    currency: "INR",
    status: "created",
    razorpayOrderId: razorpayOrder.id,
    notes: {
      razorpayReceipt: razorpayOrder.receipt,
    },
  });

  res.status(201).json({
    success: true,
    message: "Razorpay order created successfully",
    order,
    razorpayOrder: {
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    },
    key: process.env.RAZORPAY_KEY_ID,
  });
});

/* =========================
   @desc    Verify razorpay payment
   @route   POST /api/payments/razorpay/verify
   @access  Private
========================= */
export const verifyRazorpayPayment = asyncHandler(async (req, res) => {
  const {
    orderId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    res.status(400);
    throw new Error("Payment verification fields are required");
  }

  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized");
  }

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    res.status(400);
    throw new Error("Invalid payment signature");
  }

  if (!order.stockAdjusted) {
    await decreaseOrderStock(order.orderItems);
    order.stockAdjusted = true;
  }

  order.isPaid = true;
  order.paidAt = new Date();
  order.orderStatus = "confirmed";
  order.paymentResult = {
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
    status: "paid",
    paidAt: new Date(),
  };

  await order.save();

  const payment = await Payment.findOne({ order: order._id });
  if (payment) {
    payment.status = "paid";
    payment.razorpayOrderId = razorpay_order_id;
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    payment.paidAt = new Date();
    await payment.save();
  }

  if (order.couponCode) {
    await applyCouponUsage({ couponCode: order.couponCode, userId: req.user._id });
  }

  res.json({
    success: true,
    message: "Payment verified successfully",
    order,
  });
});