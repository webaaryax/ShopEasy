import asyncHandler from "../utils/asyncHandler.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";


export const getDashboardOverview = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    totalProducts,
    totalOrders,
    deliveredOrders,
    pendingOrders,
    paidOrders,
    unpaidOrders,
    outOfStockProducts,
    lowStockProducts,
    salesAgg,
  ] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.countDocuments({ orderStatus: "delivered" }),
    Order.countDocuments({
      orderStatus: { $in: ["pending", "confirmed", "processing", "shipped"] },
    }),
    Order.countDocuments({ isPaid: true }),
    Order.countDocuments({ isPaid: false }),
    Product.countDocuments({ stock: { $lte: 0 } }),
    Product.countDocuments({ stock: { $gt: 0, $lte: 5 } }),
    Order.aggregate([
      {
        $group: {
          _id: null,
          totalSales: { $sum: "$totalPrice" }, // paid + unpaid dono
          paidSales: {
            $sum: {
              $cond: [{ $eq: ["$isPaid", true] }, "$totalPrice", 0],
            },
          },
          unpaidSales: {
            $sum: {
              $cond: [{ $eq: ["$isPaid", false] }, "$totalPrice", 0],
            },
          },
        },
      },
    ]),
  ]);

  res.json({
    success: true,
    stats: {
      totalUsers,
      totalProducts,
      totalOrders,
      deliveredOrders,
      pendingOrders,
      paidOrders,
      unpaidOrders,
      outOfStockProducts,
      lowStockProducts,
      totalSales: salesAgg[0]?.totalSales || 0,
      paidSales: salesAgg[0]?.paidSales || 0,
      unpaidSales: salesAgg[0]?.unpaidSales || 0,
    },
  });
});

export const getLowStockProducts = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 8;

  const products = await Product.find({
    stock: { $gte: 0, $lte: 5 },
    isActive: true,
  })
    .select("name slug images category price salePrice stock")
    .sort({ stock: 1, updatedAt: -1 })
    .limit(limit);

  res.json({
    success: true,
    products,
  });
});

export const getRecentOrders = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 6;

  const orders = await Order.find({})
    .populate("user", "name email")
    .select(
      "_id user totalPrice orderStatus paymentMethod isPaid deliveryMethod createdAt orderItems"
    )
    .sort({ createdAt: -1 })
    .limit(limit);

  res.json({
    success: true,
    orders,
  });
});

export const getSalesChart = asyncHandler(async (req, res) => {
  const days = Number(req.query.days) || 7;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - (days - 1));
  startDate.setHours(0, 0, 0, 0);

  const sales = await Order.aggregate([
    {
      $match: {
        isPaid: true,
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
          day: { $dayOfMonth: "$createdAt" },
        },
        totalSales: { $sum: "$totalPrice" },
        totalOrders: { $sum: 1 },
      },
    },
    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
        "_id.day": 1,
      },
    },
  ]);

  const chartMap = new Map();

  for (let i = 0; i < days; i += 1) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);

    const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    chartMap.set(key, {
      date: date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
      sales: 0,
      orders: 0,
    });
  }

  sales.forEach((item) => {
    const key = `${item._id.year}-${item._id.month}-${item._id.day}`;
    if (chartMap.has(key)) {
      chartMap.set(key, {
        date: chartMap.get(key).date,
        sales: item.totalSales,
        orders: item.totalOrders,
      });
    }
  });

  res.json({
    success: true,
    chartData: Array.from(chartMap.values()),
  });
});