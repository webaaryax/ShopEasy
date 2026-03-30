import Coupon from "../models/Coupon.js";
import asyncHandler from "../utils/asyncHandler.js";

/* =========================
   @desc    Create coupon
   @route   POST /api/coupons
   @access  Private/Admin
========================= */
export const createCoupon = asyncHandler(async (req, res) => {
  const {
    code,
    description,
    discountType,
    discountValue,
    minOrderValue,
    maxDiscount,
    usageLimit,
    userUsageLimit,
    startsAt,
    expiresAt,
    isActive,
  } = req.body;

  if (!code || !discountType || !discountValue || !expiresAt) {
    res.status(400);
    throw new Error("code, discountType, discountValue and expiresAt are required");
  }

  const normalizedCode = code.trim().toUpperCase();

  const existingCoupon = await Coupon.findOne({ code: normalizedCode });
  if (existingCoupon) {
    res.status(400);
    throw new Error("Coupon code already exists");
  }

  if (!["percentage", "fixed"].includes(discountType)) {
    res.status(400);
    throw new Error("Invalid discount type");
  }

  const discountNum = Number(discountValue);

  if (discountType === "percentage" && discountNum > 100) {
    res.status(400);
    throw new Error("Percentage discount cannot be greater than 100");
  }

  const coupon = await Coupon.create({
    code: normalizedCode,
    description: description || "",
    discountType,
    discountValue: discountNum,
    minOrderValue: Number(minOrderValue) || 0,
    maxDiscount: Number(maxDiscount) || 0,
    usageLimit: Number(usageLimit) || 0,
    userUsageLimit: Number(userUsageLimit) || 1,
    startsAt: startsAt || null,
    expiresAt,
    isActive:
      isActive === undefined
        ? true
        : String(isActive) === "true" || isActive === true,
  });

  res.status(201).json({
    success: true,
    message: "Coupon created successfully",
    coupon,
  });
});

/* =========================
   @desc    Get all coupons
   @route   GET /api/coupons
   @access  Private/Admin
========================= */
export const getCoupons = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const keyword = req.query.keyword?.trim() || "";
  const isActive = req.query.isActive;

  const query = {};

  if (keyword) {
    query.$or = [
      { code: { $regex: keyword, $options: "i" } },
      { description: { $regex: keyword, $options: "i" } },
    ];
  }

  if (isActive !== undefined && isActive !== "") {
    query.isActive = isActive === "true";
  }

  const totalCoupons = await Coupon.countDocuments(query);
  const coupons = await Coupon.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    coupons,
    page,
    pages: Math.ceil(totalCoupons / limit),
    totalCoupons,
  });
});

/* =========================
   @desc    Get coupon by id
   @route   GET /api/coupons/:id
   @access  Private/Admin
========================= */
export const getCouponById = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    res.status(404);
    throw new Error("Coupon not found");
  }

  res.json({
    success: true,
    coupon,
  });
});

/* =========================
   @desc    Update coupon
   @route   PUT /api/coupons/:id
   @access  Private/Admin
========================= */
export const updateCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    res.status(404);
    throw new Error("Coupon not found");
  }

  const {
    code,
    description,
    discountType,
    discountValue,
    minOrderValue,
    maxDiscount,
    usageLimit,
    userUsageLimit,
    startsAt,
    expiresAt,
    isActive,
  } = req.body;

  if (code && code.trim().toUpperCase() !== coupon.code) {
    const existingCoupon = await Coupon.findOne({
      code: code.trim().toUpperCase(),
      _id: { $ne: coupon._id },
    });

    if (existingCoupon) {
      res.status(400);
      throw new Error("Coupon code already exists");
    }
  }

  const finalDiscountType = discountType ?? coupon.discountType;
  const finalDiscountValue =
    discountValue !== undefined ? Number(discountValue) : coupon.discountValue;

  if (finalDiscountType === "percentage" && finalDiscountValue > 100) {
    res.status(400);
    throw new Error("Percentage discount cannot be greater than 100");
  }

  coupon.code = code ? code.trim().toUpperCase() : coupon.code;
  coupon.description = description ?? coupon.description;
  coupon.discountType = finalDiscountType;
  coupon.discountValue = finalDiscountValue;
  coupon.minOrderValue =
    minOrderValue !== undefined ? Number(minOrderValue) : coupon.minOrderValue;
  coupon.maxDiscount =
    maxDiscount !== undefined ? Number(maxDiscount) : coupon.maxDiscount;
  coupon.usageLimit =
    usageLimit !== undefined ? Number(usageLimit) : coupon.usageLimit;
  coupon.userUsageLimit =
    userUsageLimit !== undefined ? Number(userUsageLimit) : coupon.userUsageLimit;
  coupon.startsAt = startsAt !== undefined ? startsAt || null : coupon.startsAt;
  coupon.expiresAt = expiresAt ?? coupon.expiresAt;
  coupon.isActive =
    isActive !== undefined
      ? String(isActive) === "true" || isActive === true
      : coupon.isActive;

  const updatedCoupon = await coupon.save();

  res.json({
    success: true,
    message: "Coupon updated successfully",
    coupon: updatedCoupon,
  });
});

/* =========================
   @desc    Delete coupon
   @route   DELETE /api/coupons/:id
   @access  Private/Admin
========================= */
export const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);

  if (!coupon) {
    res.status(404);
    throw new Error("Coupon not found");
  }

  await coupon.deleteOne();

  res.json({
    success: true,
    message: "Coupon deleted successfully",
  });
});

/* =========================
   @desc    Apply coupon
   @route   POST /api/coupons/apply
   @access  Private
========================= */
export const applyCoupon = asyncHandler(async (req, res) => {
  const { code, cartTotal } = req.body;

  if (!code || cartTotal === undefined) {
    res.status(400);
    throw new Error("Coupon code and cart total are required");
  }

  const coupon = await Coupon.findOne({ code: code.trim().toUpperCase() });

  if (!coupon) {
    res.status(404);
    throw new Error("Invalid coupon code");
  }

  if (!coupon.isActive) {
    res.status(400);
    throw new Error("Coupon is inactive");
  }

  const now = new Date();

  if (coupon.startsAt && now < new Date(coupon.startsAt)) {
    res.status(400);
    throw new Error("Coupon is not active yet");
  }

  if (now > new Date(coupon.expiresAt)) {
    res.status(400);
    throw new Error("Coupon has expired");
  }

  const total = Number(cartTotal);

  if (total < coupon.minOrderValue) {
    res.status(400);
    throw new Error(`Minimum order value should be ₹${coupon.minOrderValue}`);
  }

  if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
    res.status(400);
    throw new Error("Coupon usage limit reached");
  }

  let userUsage = 0;

  if (req.user?._id) {
    const usageRecord = coupon.usedBy.find(
      (item) => item.user?.toString() === req.user._id.toString()
    );
    userUsage = usageRecord?.count || 0;
  }

  if (userUsage >= coupon.userUsageLimit) {
    res.status(400);
    throw new Error("You have already used this coupon maximum times");
  }

  let discountAmount = 0;

  if (coupon.discountType === "percentage") {
    discountAmount = (total * coupon.discountValue) / 100;

    if (coupon.maxDiscount > 0) {
      discountAmount = Math.min(discountAmount, coupon.maxDiscount);
    }
  } else {
    discountAmount = coupon.discountValue;
  }

  discountAmount = Math.min(discountAmount, total);

  res.json({
    success: true,
    message: "Coupon applied successfully",
    coupon: {
      _id: coupon._id,
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
    },
    cartTotal: total,
    discountAmount,
    finalTotal: total - discountAmount,
  });
});