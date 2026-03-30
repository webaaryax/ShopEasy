import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  getProductBySlug,
  updateProduct,
  deleteProduct,
  deleteProductImage,
  deleteProductVideo,
  createProductReview,
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import { productMediaUpload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

/* =========================
   Public Routes
========================= */

// Get all products
router.get("/", getProducts);

// Get single product by slug
router.get("/slug/:slug", getProductBySlug);

// Get single product by id
router.get("/:id", getProductById);

/* =========================
   Private/User Routes
========================= */

// Add product review
router.post("/:id/reviews", protect, createProductReview);

/* =========================
   Private/Admin Routes
========================= */

// Create product
router.post("/", protect, admin, productMediaUpload, createProduct);

// Update product
router.put("/:id", protect, admin, productMediaUpload, updateProduct);

// Delete product
router.delete("/:id", protect, admin, deleteProduct);

// Delete single product image
router.delete("/:id/image", protect, admin, deleteProductImage);

// Delete single product video
router.delete("/:id/video", protect, admin, deleteProductVideo);

export default router; 