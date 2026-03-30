import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: String,
    rating: { type: Number, min: 1, max: 5 },
    comment: String,
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const specificationSchema = new mongoose.Schema(
  {
    key: String,
    value: String,
  },
  { _id: false }
);

const mediaSchema = new mongoose.Schema(
  {
    url: String,
    public_id: String,
    resource_type: String,
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },

    shortDescription: { type: String, trim: true, default: "" },
    description: { type: String, trim: true, default: "" },
    brand: { type: String, trim: true, default: "" },

    category: { type: String, required: true, trim: true },
    subCategory: { type: String, trim: true, default: "" },

    price: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0, default: 0 },
    discountPercent: { type: Number, min: 0, max: 100, default: 0 },
    stock: { type: Number, default: 0, min: 0 },

    minOrderQty: { type: Number, min: 1, default: 1 },
    maxOrderQty: { type: Number, min: 1, default: 10 },

    images: [mediaSchema],
    videos: [mediaSchema],

    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },

    tags: [{ type: String, trim: true }],

    specifications: [specificationSchema],

    reviews: [reviewSchema],

    averageRating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0, min: 0 },

    relatedProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],

    sku: { type: String, trim: true, default: "" },

    weight: { type: Number, min: 0, default: 0 },
    dimensions: {
      length: { type: Number, min: 0, default: 0 },
      width: { type: Number, min: 0, default: 0 },
      height: { type: Number, min: 0, default: 0 },
    },
  },
  { timestamps: true }
);

productSchema.index({ name: "text", category: "text", subCategory: "text", tags: "text", brand: "text" });

const Product = mongoose.model("Product", productSchema);

export default Product;
