import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUpload.js";
import {
  parseJSONField,
  normalizeTags,
  calculateDiscountPercent,
} from "../utils/productHelpers.js";

const MAX_IMAGES = 4;
const MAX_VIDEOS = 2;

/* =========================
   @desc    Create Product
   @route   POST /api/products
   @access  Private/Admin
========================= */
export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    slug,
    shortDescription,
    description,
    brand,
    category,
    subCategory,
    price,
    salePrice,
    stock,
    minOrderQty,
    maxOrderQty,
    isFeatured,
    isActive,
    tags,
    specifications,
    relatedProducts,
    sku,
    weight,
    dimensions,
  } = req.body;

  if (!name || !slug || !category || !subCategory || price === undefined) {
    res.status(400);
    throw new Error(
      "name, slug, category, subCategory and price are required"
    );
  }

  const existingProduct = await Product.findOne({ slug: slug.toLowerCase() });
  if (existingProduct) {
    res.status(400);
    throw new Error("Product slug already exists");
  }

  const imageFiles = req.files?.images || [];
  const videoFiles = req.files?.videos || [];

  if (imageFiles.length > MAX_IMAGES) {
    res.status(400);
    throw new Error(`Maximum ${MAX_IMAGES} images allowed`);
  }

  if (videoFiles.length > MAX_VIDEOS) {
    res.status(400);
    throw new Error(`Maximum ${MAX_VIDEOS} videos allowed`);
  }

  const numericPrice = Number(price);
  const numericSalePrice = salePrice ? Number(salePrice) : 0;
  const numericStock = stock ? Number(stock) : 0;
  const numericMinOrderQty = minOrderQty ? Number(minOrderQty) : 1;
  const numericMaxOrderQty = maxOrderQty ? Number(maxOrderQty) : 10;

  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    res.status(400);
    throw new Error("Valid price is required");
  }

  if (!Number.isNaN(numericSalePrice) && numericSalePrice > numericPrice) {
    res.status(400);
    throw new Error("Sale price cannot be greater than price");
  }

  if (numericStock < 0) {
    res.status(400);
    throw new Error("Stock cannot be negative");
  }

  if (numericMinOrderQty <= 0 || numericMaxOrderQty <= 0) {
    res.status(400);
    throw new Error("Min and max order quantity must be greater than 0");
  }

  if (numericMinOrderQty > numericMaxOrderQty) {
    res.status(400);
    throw new Error("Min order quantity cannot be greater than max order quantity");
  }

  const imageUploads = [];
  const videoUploads = [];

  for (const file of imageFiles) {
    const uploaded = await uploadToCloudinary(
      file.buffer,
      "products/images",
      "image"
    );

    imageUploads.push({
      url: uploaded.secure_url,
      public_id: uploaded.public_id,
      resource_type: uploaded.resource_type,
    });
  }

  for (const file of videoFiles) {
    const uploaded = await uploadToCloudinary(
      file.buffer,
      "products/videos",
      "video"
    );

    videoUploads.push({
      url: uploaded.secure_url,
      public_id: uploaded.public_id,
      resource_type: uploaded.resource_type,
    });
  }

  const parsedSpecifications = parseJSONField(specifications, []);
  const parsedRelatedProducts = parseJSONField(relatedProducts, []);
  const parsedDimensions = parseJSONField(dimensions, {
    length: 0,
    width: 0,
    height: 0,
  });

  const product = await Product.create({
    name: name.trim(),
    slug: slug.toLowerCase().trim(),
    shortDescription,
    description,
    brand,
    category,
    subCategory,
    price: numericPrice,
    salePrice: numericSalePrice,
    discountPercent: calculateDiscountPercent(numericPrice, numericSalePrice),
    stock: numericStock,
    minOrderQty: numericMinOrderQty,
    maxOrderQty: numericMaxOrderQty,
    images: imageUploads,
    videos: videoUploads,
    isFeatured: String(isFeatured) === "true" || isFeatured === true,
    isActive:
      isActive === undefined
        ? true
        : String(isActive) === "true" || isActive === true,
    tags: normalizeTags(tags),
    specifications: Array.isArray(parsedSpecifications) ? parsedSpecifications : [],
    relatedProducts: Array.isArray(parsedRelatedProducts) ? parsedRelatedProducts : [],
    sku,
    weight: weight ? Number(weight) : 0,
    dimensions: parsedDimensions,
  });

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    product,
  });
});

/* =========================
   @desc    Get All Products
   @route   GET /api/products
   @access  Public
========================= */
export const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const keyword = req.query.keyword?.trim() || "";
  const category = req.query.category || "";
  const subCategory = req.query.subCategory || "";
  const brand = req.query.brand || "";
  const minPrice = req.query.minPrice ? Number(req.query.minPrice) : 0;
  const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : 0;
  const isFeatured = req.query.isFeatured;
  const isActive = req.query.isActive;
  const sort = req.query.sort || "newest";

  const query = {};

  if (keyword) {
    query.$or = [
      { name: { $regex: keyword, $options: "i" } },
      { brand: { $regex: keyword, $options: "i" } },
      { category: { $regex: keyword, $options: "i" } },
      { subCategory: { $regex: keyword, $options: "i" } },
      { tags: { $in: [new RegExp(keyword, "i")] } },
    ];
  }

  if (category) query.category = category;
  if (subCategory) query.subCategory = subCategory;
  if (brand) query.brand = brand;

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = minPrice;
    if (maxPrice) query.price.$lte = maxPrice;
  }

  if (isFeatured !== undefined) {
    query.isFeatured = isFeatured === "true";
  }

  if (isActive !== undefined) {
    query.isActive = isActive === "true";
  } else {
    query.isActive = true;
  }

  let sortOption = { createdAt: -1 };

  if (sort === "price_asc") sortOption = { price: 1 };
  if (sort === "price_desc") sortOption = { price: -1 };
  if (sort === "name_asc") sortOption = { name: 1 };
  if (sort === "name_desc") sortOption = { name: -1 };
  if (sort === "oldest") sortOption = { createdAt: 1 };
  if (sort === "rating_desc") sortOption = { averageRating: -1 };

  const totalProducts = await Product.countDocuments(query);
  const products = await Product.find(query)
    .populate("relatedProducts", "name slug price salePrice images")
    .sort(sortOption)
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    products,
    page,
    pages: Math.ceil(totalProducts / limit),
    totalProducts,
  });
});

/* =========================
   @desc    Get Single Product by ID
   @route   GET /api/products/:id
   @access  Public
========================= */
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    "relatedProducts",
    "name slug price salePrice images stock"
  );

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.json({
    success: true,
    product,
  });
});

/* =========================
   @desc    Get Single Product by Slug
   @route   GET /api/products/slug/:slug
   @access  Public
========================= */
export const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({
    slug: req.params.slug.toLowerCase(),
  }).populate("relatedProducts", "name slug price salePrice images stock");

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.json({
    success: true,
    product,
  });
});

/* =========================
   @desc    Update Product
   @route   PUT /api/products/:id
   @access  Private/Admin
========================= */
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const {
    name,
    slug,
    shortDescription,
    description,
    brand,
    category,
    subCategory,
    price,
    salePrice,
    stock,
    minOrderQty,
    maxOrderQty,
    isFeatured,
    isActive,
    tags,
    specifications,
    relatedProducts,
    sku,
    weight,
    dimensions,
    existingImages,
    existingVideos,
  } = req.body;

  if (slug && slug !== product.slug) {
    const slugExists = await Product.findOne({
      slug: slug.toLowerCase(),
      _id: { $ne: product._id },
    });

    if (slugExists) {
      res.status(400);
      throw new Error("Another product with this slug already exists");
    }
  }

  let finalImages = parseJSONField(existingImages, product.images || []);
  let finalVideos = parseJSONField(existingVideos, product.videos || []);

  if (!Array.isArray(finalImages)) finalImages = product.images || [];
  if (!Array.isArray(finalVideos)) finalVideos = product.videos || [];

  const newImageFiles = req.files?.images || [];
  const newVideoFiles = req.files?.videos || [];

  if (finalImages.length + newImageFiles.length > MAX_IMAGES) {
    res.status(400);
    throw new Error(`Maximum ${MAX_IMAGES} images allowed`);
  }

  if (finalVideos.length + newVideoFiles.length > MAX_VIDEOS) {
    res.status(400);
    throw new Error(`Maximum ${MAX_VIDEOS} videos allowed`);
  }

  for (const file of newImageFiles) {
    const uploaded = await uploadToCloudinary(
      file.buffer,
      "products/images",
      "image"
    );

    finalImages.push({
      url: uploaded.secure_url,
      public_id: uploaded.public_id,
      resource_type: uploaded.resource_type,
    });
  }

  for (const file of newVideoFiles) {
    const uploaded = await uploadToCloudinary(
      file.buffer,
      "products/videos",
      "video"
    );

    finalVideos.push({
      url: uploaded.secure_url,
      public_id: uploaded.public_id,
      resource_type: uploaded.resource_type,
    });
  }

  const nextPrice = price !== undefined ? Number(price) : product.price;
  const nextSalePrice =
    salePrice !== undefined ? Number(salePrice) : product.salePrice;
  const nextStock = stock !== undefined ? Number(stock) : product.stock;
  const nextMinOrderQty =
    minOrderQty !== undefined ? Number(minOrderQty) : product.minOrderQty;
  const nextMaxOrderQty =
    maxOrderQty !== undefined ? Number(maxOrderQty) : product.maxOrderQty;

  if (Number.isNaN(nextPrice) || nextPrice < 0) {
    res.status(400);
    throw new Error("Valid price is required");
  }

  if (!Number.isNaN(nextSalePrice) && nextSalePrice > nextPrice) {
    res.status(400);
    throw new Error("Sale price cannot be greater than price");
  }

  if (nextStock < 0) {
    res.status(400);
    throw new Error("Stock cannot be negative");
  }

  if (nextMinOrderQty <= 0 || nextMaxOrderQty <= 0) {
    res.status(400);
    throw new Error("Min and max order quantity must be greater than 0");
  }

  if (nextMinOrderQty > nextMaxOrderQty) {
    res.status(400);
    throw new Error("Min order quantity cannot be greater than max order quantity");
  }

  product.name = name ?? product.name;
  product.slug = slug ? slug.toLowerCase() : product.slug;
  product.shortDescription = shortDescription ?? product.shortDescription;
  product.description = description ?? product.description;
  product.brand = brand ?? product.brand;
  product.category = category ?? product.category;
  product.subCategory = subCategory ?? product.subCategory;
  product.price = nextPrice;
  product.salePrice = nextSalePrice;
  product.stock = nextStock;
  product.minOrderQty = nextMinOrderQty;
  product.maxOrderQty = nextMaxOrderQty;
  product.isFeatured =
    isFeatured !== undefined
      ? String(isFeatured) === "true" || isFeatured === true
      : product.isFeatured;
  product.isActive =
    isActive !== undefined
      ? String(isActive) === "true" || isActive === true
      : product.isActive;
  product.tags = tags !== undefined ? normalizeTags(tags) : product.tags;
  product.specifications =
    specifications !== undefined
      ? parseJSONField(specifications, [])
      : product.specifications;
  product.relatedProducts =
    relatedProducts !== undefined
      ? parseJSONField(relatedProducts, [])
      : product.relatedProducts;
  product.sku = sku ?? product.sku;
  product.weight = weight !== undefined ? Number(weight) : product.weight;
  product.dimensions =
    dimensions !== undefined
      ? parseJSONField(dimensions, product.dimensions)
      : product.dimensions;

  product.images = finalImages;
  product.videos = finalVideos;
  product.discountPercent = calculateDiscountPercent(
    product.price,
    product.salePrice
  );

  const updatedProduct = await product.save();

  res.json({
    success: true,
    message: "Product updated successfully",
    product: updatedProduct,
  });
});

/* =========================
   @desc    Delete Product
   @route   DELETE /api/products/:id
   @access  Private/Admin
========================= */
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  for (const image of product.images || []) {
    if (image.public_id) {
      await deleteFromCloudinary(image.public_id, "image");
    }
  }

  for (const video of product.videos || []) {
    if (video.public_id) {
      await deleteFromCloudinary(video.public_id, "video");
    }
  }

  await product.deleteOne();

  res.json({
    success: true,
    message: "Product deleted successfully",
  });
});

/* =========================
   @desc    Delete single product image
   @route   DELETE /api/products/:id/image
   @access  Private/Admin
========================= */
export const deleteProductImage = asyncHandler(async (req, res) => {
  const { public_id } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const imageExists = product.images.find((img) => img.public_id === public_id);

  if (!imageExists) {
    res.status(404);
    throw new Error("Image not found");
  }

  await deleteFromCloudinary(public_id, "image");

  product.images = product.images.filter((img) => img.public_id !== public_id);
  await product.save();

  res.json({
    success: true,
    message: "Image removed successfully",
    images: product.images,
  });
});

/* =========================
   @desc    Delete single product video
   @route   DELETE /api/products/:id/video
   @access  Private/Admin
========================= */
export const deleteProductVideo = asyncHandler(async (req, res) => {
  const { public_id } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const videoExists = product.videos.find((vid) => vid.public_id === public_id);

  if (!videoExists) {
    res.status(404);
    throw new Error("Video not found");
  }

  await deleteFromCloudinary(public_id, "video");

  product.videos = product.videos.filter((vid) => vid.public_id !== public_id);
  await product.save();

  res.json({
    success: true,
    message: "Video removed successfully",
    videos: product.videos,
  });
});

/* =========================
   @desc    Create Product Review
   @route   POST /api/products/:id/reviews
   @access  Private
========================= */
export const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const alreadyReviewed = product.reviews.find(
    (review) => review.user?.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    res.status(400);
    throw new Error("Product already reviewed by this user");
  }

  const review = {
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  };

  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  product.averageRating =
    product.reviews.reduce((acc, item) => acc + item.rating, 0) /
    product.reviews.length;

  await product.save();

  res.status(201).json({
    success: true,
    message: "Review added successfully",
  });
});