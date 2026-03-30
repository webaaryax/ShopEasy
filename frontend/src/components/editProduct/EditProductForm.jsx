import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Image as ImageIcon,
  IndianRupee,
  Layers3,
  Loader2,
  Package,
  Plus,
  Save,
  Tag,
  Trash2,
  Upload,
  Video,
  Box,
  X,
} from "lucide-react";
import {
  getProductByIdApi,
  updateProductApi,
  deleteProductImageApi,
  deleteProductVideoApi,
} from "../../services/productApi";

const MAX_IMAGES = 4;
const MAX_VIDEOS = 2;

const PRODUCT_CATEGORIES = [
  {
    name: "Electronics",
    subCategories: [
      "Mobiles",
      "Smartphones",
      "Feature Phones",
      "Accessories",
      "Laptops",
      "Desktops",
      "Monitors",
      "Computer Accessories",
      "Televisions",
      "Refrigerators",
      "Washing Machines",
      "Air Conditioners",
      "DSLR",
      "Mirrorless",
      "Camera Accessories",
    ],
  },
  {
    name: "Fashion",
    subCategories: [
      "Men Clothing",
      "Footwear",
      "Watches",
      "Accessories",
      "Women Clothing",
      "Jewelry",
      "Handbags",
      "Kids Clothing",
      "Toys",
    ],
  },
  {
    name: "Home & Furniture",
    subCategories: [
      "Beds",
      "Sofas",
      "Chairs",
      "Tables",
      "Wall Art",
      "Lighting",
      "Clocks",
      "Cookware",
      "Dinner Sets",
      "Kitchen Tools",
    ],
  },
  {
    name: "Beauty & Personal Care",
    subCategories: [
      "Face Makeup",
      "Eye Makeup",
      "Lip Products",
      "Shampoo",
      "Conditioner",
      "Hair Oil",
      "Face Wash",
      "Creams",
      "Sunscreen",
    ],
  },
  {
    name: "Sports & Fitness",
    subCategories: [
      "Dumbbells",
      "Treadmills",
      "Cricket",
      "Football",
      "Yoga Mats",
      "Resistance Bands",
    ],
  },
  {
    name: "Books & Stationery",
    subCategories: [
      "Fiction",
      "Non-Fiction",
      "Educational",
      "Notebooks",
      "Pens",
      "Office Supplies",
    ],
  },
  {
    name: "Toys & Baby Products",
    subCategories: [
      "Educational Toys",
      "Action Figures",
      "Diapers",
      "Baby Food",
      "Baby Clothing",
    ],
  },
  {
    name: "Automotive",
    subCategories: ["Car Accessories", "Bike Accessories", "Spare Parts"],
  },
  {
    name: "Grocery",
    subCategories: [
      "Rice",
      "Atta",
      "Dal",
      "Chips",
      "Biscuits",
      "Tea",
      "Coffee",
      "Juice",
    ],
  },
  {
    name: "Pet Supplies",
    subCategories: ["Dog Supplies", "Cat Supplies", "Pet Food"],
  },
];

const emptySpec = { key: "", value: "" };

const initialFormState = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  brand: "",
  category: "",
  subCategory: "",
  price: "",
  salePrice: "",
  stock: "",
  minOrderQty: "1",
  maxOrderQty: "10",
  isFeatured: false,
  isActive: true,
  tags: "",
  sku: "",
  weight: "",
  dimensions: {
    length: "",
    width: "",
    height: "",
  },
  relatedProducts: "",
};

const EditProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormState);
  const [specifications, setSpecifications] = useState([emptySpec]);

  const [existingImages, setExistingImages] = useState([]);
  const [existingVideos, setExistingVideos] = useState([]);

  const [newImages, setNewImages] = useState([]);
  const [newVideos, setNewVideos] = useState([]);
  const [newImagePreviews, setNewImagePreviews] = useState([]);
  const [newVideoPreviews, setNewVideoPreviews] = useState([]);

  const [fetchLoading, setFetchLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [mediaLoading, setMediaLoading] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const availableSubCategories = useMemo(() => {
    const selectedCategory = PRODUCT_CATEGORIES.find(
      (item) => item.name === formData.category
    );
    return selectedCategory ? selectedCategory.subCategories : [];
  }, [formData.category]);

  const totalImagesCount = existingImages.length + newImages.length;
  const totalVideosCount = existingVideos.length + newVideos.length;

  const discountPercent = useMemo(() => {
    const price = Number(formData.price);
    const salePrice = Number(formData.salePrice);

    if (!price || !salePrice || salePrice >= price) return 0;
    return Math.round(((price - salePrice) / price) * 100);
  }, [formData.price, formData.salePrice]);

  const clearAlerts = () => {
    setError("");
    setMessage("");
  };

  const revokePreviewUrls = (urls = []) => {
    urls.forEach((url) => URL.revokeObjectURL(url));
  };

  useEffect(() => {
    return () => {
      revokePreviewUrls(newImagePreviews);
      revokePreviewUrls(newVideoPreviews);
    };
  }, [newImagePreviews, newVideoPreviews]);

  const fetchProduct = async () => {
    try {
      setFetchLoading(true);
      clearAlerts();

      const response = await getProductByIdApi(id);
      const product = response?.data?.product;

      if (!product) {
        setError("Product not found");
        return;
      }

      setFormData({
        name: product.name || "",
        slug: product.slug || "",
        shortDescription: product.shortDescription || "",
        description: product.description || "",
        brand: product.brand || "",
        category: product.category || "",
        subCategory: product.subCategory || "",
        price: product.price ?? "",
        salePrice: product.salePrice ?? "",
        stock: product.stock ?? "",
        minOrderQty: String(product.minOrderQty ?? 1),
        maxOrderQty: String(product.maxOrderQty ?? 10),
        isFeatured: !!product.isFeatured,
        isActive: product.isActive !== undefined ? !!product.isActive : true,
        tags: Array.isArray(product.tags) ? product.tags.join(", ") : "",
        sku: product.sku || "",
        weight: product.weight ?? "",
        dimensions: {
          length: product.dimensions?.length ?? "",
          width: product.dimensions?.width ?? "",
          height: product.dimensions?.height ?? "",
        },
        relatedProducts: Array.isArray(product.relatedProducts)
          ? product.relatedProducts.map((item) => item?._id || item).join(", ")
          : "",
      });

      setSpecifications(
        Array.isArray(product.specifications) && product.specifications.length
          ? product.specifications
          : [emptySpec]
      );

      setExistingImages(Array.isArray(product.images) ? product.images : []);
      setExistingVideos(Array.isArray(product.videos) ? product.videos : []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load product"
      );
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    clearAlerts();

    if (name.startsWith("dimensions.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        dimensions: {
          ...prev.dimensions,
          [key]: value,
        },
      }));
      return;
    }

    if (name === "category") {
      setFormData((prev) => ({
        ...prev,
        category: value,
        subCategory: "",
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSlugGenerate = () => {
    if (!formData.name.trim()) return;

    const generatedSlug = formData.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    setFormData((prev) => ({
      ...prev,
      slug: generatedSlug,
    }));
  };

  const handleSpecificationChange = (index, field, value) => {
    setSpecifications((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addSpecification = () => {
    setSpecifications((prev) => [...prev, { key: "", value: "" }]);
  };

  const removeSpecification = (index) => {
    setSpecifications((prev) => {
      if (prev.length === 1) return prev;
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleNewImagesChange = (e) => {
    const files = Array.from(e.target.files || []);
    clearAlerts();

    const remainingSlots = MAX_IMAGES - existingImages.length;

    if (remainingSlots <= 0) {
      setError(`Maximum ${MAX_IMAGES} images already added`);
      e.target.value = "";
      return;
    }

    if (files.length > remainingSlots) {
      setError(
        `You can upload only ${remainingSlots} more image${
          remainingSlots > 1 ? "s" : ""
        }`
      );
      e.target.value = "";
      return;
    }

    const invalidFile = files.find((file) => !file.type.startsWith("image/"));
    if (invalidFile) {
      setError("Only image files are allowed");
      e.target.value = "";
      return;
    }

    revokePreviewUrls(newImagePreviews);
    setNewImages(files);
    setNewImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleNewVideosChange = (e) => {
    const files = Array.from(e.target.files || []);
    clearAlerts();

    const remainingSlots = MAX_VIDEOS - existingVideos.length;

    if (remainingSlots <= 0) {
      setError(`Maximum ${MAX_VIDEOS} videos already added`);
      e.target.value = "";
      return;
    }

    if (files.length > remainingSlots) {
      setError(
        `You can upload only ${remainingSlots} more video${
          remainingSlots > 1 ? "s" : ""
        }`
      );
      e.target.value = "";
      return;
    }

    const invalidFile = files.find((file) => !file.type.startsWith("video/"));
    if (invalidFile) {
      setError("Only video files are allowed");
      e.target.value = "";
      return;
    }

    revokePreviewUrls(newVideoPreviews);
    setNewVideos(files);
    setNewVideoPreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const removeNewImage = (index) => {
    const updatedFiles = [...newImages];
    const updatedPreviews = [...newImagePreviews];

    URL.revokeObjectURL(updatedPreviews[index]);
    updatedFiles.splice(index, 1);
    updatedPreviews.splice(index, 1);

    setNewImages(updatedFiles);
    setNewImagePreviews(updatedPreviews);
  };

  const removeNewVideo = (index) => {
    const updatedFiles = [...newVideos];
    const updatedPreviews = [...newVideoPreviews];

    URL.revokeObjectURL(updatedPreviews[index]);
    updatedFiles.splice(index, 1);
    updatedPreviews.splice(index, 1);

    setNewVideos(updatedFiles);
    setNewVideoPreviews(updatedPreviews);
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Product name is required";
    if (!formData.slug.trim()) return "Slug is required";
    if (!formData.brand.trim()) return "Brand is required";
    if (!formData.category) return "Category is required";
    if (!formData.subCategory) return "Sub category is required";

    if (!availableSubCategories.includes(formData.subCategory)) {
      return "Selected sub category is invalid";
    }

    if (formData.price === "" || Number(formData.price) < 0) {
      return "Valid price is required";
    }

    if (formData.salePrice && Number(formData.salePrice) < 0) {
      return "Sale price cannot be negative";
    }

    if (
      formData.salePrice &&
      Number(formData.salePrice) > Number(formData.price)
    ) {
      return "Sale price cannot be greater than price";
    }

    if (formData.stock === "" || Number(formData.stock) < 0) {
      return "Stock cannot be negative";
    }

    if (Number(formData.minOrderQty) <= 0) {
      return "Min order quantity must be greater than 0";
    }

    if (Number(formData.maxOrderQty) <= 0) {
      return "Max order quantity must be greater than 0";
    }

    if (Number(formData.minOrderQty) > Number(formData.maxOrderQty)) {
      return "Min order quantity cannot be greater than max order quantity";
    }

    if (totalImagesCount > MAX_IMAGES) {
      return `Maximum ${MAX_IMAGES} images allowed`;
    }

    if (totalVideosCount > MAX_VIDEOS) {
      return `Maximum ${MAX_VIDEOS} videos allowed`;
    }

    return "";
  };

  const handleRemoveExistingImage = async (publicId) => {
    try {
      setMediaLoading(publicId);
      clearAlerts();

      await deleteProductImageApi(id, publicId);

      setExistingImages((prev) =>
        prev.filter((item) => item.public_id !== publicId)
      );
      setMessage("Image removed successfully");
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Failed to delete image"
      );
    } finally {
      setMediaLoading("");
    }
  };

  const handleRemoveExistingVideo = async (publicId) => {
    try {
      setMediaLoading(publicId);
      clearAlerts();

      await deleteProductVideoApi(id, publicId);

      setExistingVideos((prev) =>
        prev.filter((item) => item.public_id !== publicId)
      );
      setMessage("Video removed successfully");
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Failed to delete video"
      );
    } finally {
      setMediaLoading("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearAlerts();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitLoading(true);

      const payload = new FormData();

      payload.append("name", formData.name.trim());
      payload.append("slug", formData.slug.trim());
      payload.append("shortDescription", formData.shortDescription.trim());
      payload.append("description", formData.description.trim());
      payload.append("brand", formData.brand.trim());
      payload.append("category", formData.category);
      payload.append("subCategory", formData.subCategory);
      payload.append("price", Number(formData.price) || 0);
      payload.append("salePrice", Number(formData.salePrice) || 0);
      payload.append("stock", Number(formData.stock) || 0);
      payload.append("minOrderQty", Number(formData.minOrderQty) || 1);
      payload.append("maxOrderQty", Number(formData.maxOrderQty) || 10);
      payload.append("isFeatured", String(formData.isFeatured));
      payload.append("isActive", String(formData.isActive));
      payload.append("sku", formData.sku.trim());
      payload.append("weight", Number(formData.weight) || 0);

      payload.append(
        "tags",
        JSON.stringify(
          formData.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        )
      );

      payload.append(
        "specifications",
        JSON.stringify(
          specifications.filter(
            (item) => item.key.trim() !== "" || item.value.trim() !== ""
          )
        )
      );

      payload.append(
        "dimensions",
        JSON.stringify({
          length: Number(formData.dimensions.length) || 0,
          width: Number(formData.dimensions.width) || 0,
          height: Number(formData.dimensions.height) || 0,
        })
      );

      payload.append(
        "relatedProducts",
        JSON.stringify(
          formData.relatedProducts
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        )
      );

      payload.append("existingImages", JSON.stringify(existingImages));
      payload.append("existingVideos", JSON.stringify(existingVideos));

      newImages.forEach((file) => payload.append("images", file));
      newVideos.forEach((file) => payload.append("videos", file));

      const response = await updateProductApi(id, payload);

      if (response?.data?.success) {
        setMessage("Product updated successfully");

        revokePreviewUrls(newImagePreviews);
        revokePreviewUrls(newVideoPreviews);
        setNewImages([]);
        setNewVideos([]);
        setNewImagePreviews([]);
        setNewVideoPreviews([]);

        await fetchProduct();

        setTimeout(() => {
          navigate("/admin/products");
        }, 1000);
      } else {
        setError(response?.data?.message || "Failed to update product");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while updating product"
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
        <div className="flex items-center gap-3 text-gray-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading product details...
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            )}
            <p className="text-sm font-medium">{error || message}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Section
            icon={<Package className="h-5 w-5 text-gray-700" />}
            title="Basic Information"
            subtitle="Product ki main details update karo."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <InputField
                label="Product Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Slug <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="product-slug"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  />
                  <button
                    type="button"
                    onClick={handleSlugGenerate}
                    className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                  >
                    Generate
                  </button>
                </div>
              </div>

              <InputField
                label="Brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Enter brand"
                required
              />

              <InputField
                label="SKU"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="Enter SKU"
              />

              <SelectField
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                options={PRODUCT_CATEGORIES.map((item) => ({
                  label: item.name,
                  value: item.name,
                }))}
                placeholder="Select category"
              />

              <SelectField
                label="Sub Category"
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                required
                disabled={!formData.category}
                options={availableSubCategories.map((item) => ({
                  label: item,
                  value: item,
                }))}
                placeholder={
                  formData.category
                    ? "Select sub category"
                    : "First select category"
                }
              />

              <div className="md:col-span-2">
                <TextAreaField
                  label="Short Description"
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  placeholder="Enter short description"
                  rows={3}
                />
              </div>

              <div className="md:col-span-2">
                <TextAreaField
                  label="Full Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter full description"
                  rows={6}
                />
              </div>
            </div>
          </Section>

          <Section
            icon={<IndianRupee className="h-5 w-5 text-gray-700" />}
            title="Pricing & Inventory"
            subtitle="Price, stock aur quantity settings update karo."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              <InputField
                label="Price"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                placeholder="0"
                required
              />
              <InputField
                label="Sale Price"
                name="salePrice"
                type="number"
                value={formData.salePrice}
                onChange={handleChange}
                placeholder="0"
              />
              <InputField
                label="Stock"
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
                required
              />
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Discount
                </label>
                <div className="flex h-12.5 items-center rounded-xl border border-dashed border-green-300 bg-green-50 px-4 text-sm font-semibold text-green-700">
                  {discountPercent}% OFF
                </div>
              </div>
              <InputField
                label="Min Order Qty"
                name="minOrderQty"
                type="number"
                value={formData.minOrderQty}
                onChange={handleChange}
                placeholder="1"
              />
              <InputField
                label="Max Order Qty"
                name="maxOrderQty"
                type="number"
                value={formData.maxOrderQty}
                onChange={handleChange}
                placeholder="10"
              />
              <InputField
                label="Weight"
                name="weight"
                type="number"
                value={formData.weight}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
          </Section>

          <Section
            icon={<Box className="h-5 w-5 text-gray-700" />}
            title="Dimensions"
            subtitle="Length, width aur height update karo."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <InputField
                label="Length"
                name="dimensions.length"
                type="number"
                value={formData.dimensions.length}
                onChange={handleChange}
                placeholder="0"
              />
              <InputField
                label="Width"
                name="dimensions.width"
                type="number"
                value={formData.dimensions.width}
                onChange={handleChange}
                placeholder="0"
              />
              <InputField
                label="Height"
                name="dimensions.height"
                type="number"
                value={formData.dimensions.height}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
          </Section>

          <Section
            icon={<ClipboardList className="h-5 w-5 text-gray-700" />}
            title="Specifications"
            subtitle="Product specifications key-value pair me update karo."
          >
            <div className="space-y-4">
              {specifications.map((spec, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 md:grid-cols-[1fr_1fr_auto]"
                >
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) =>
                      handleSpecificationChange(index, "key", e.target.value)
                    }
                    placeholder="Specification key"
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) =>
                      handleSpecificationChange(index, "value", e.target.value)
                    }
                    placeholder="Specification value"
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpecification(index)}
                    className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-white px-4 py-3 text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addSpecification}
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                <Plus className="h-4 w-4" />
                Add Specification
              </button>
            </div>
          </Section>

          <Section
            icon={<Tag className="h-5 w-5 text-gray-700" />}
            title="Tags & Related Products"
            subtitle="Tags aur related product ids update karo."
          >
            <div className="grid grid-cols-1 gap-5">
              <InputField
                label="Tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g. premium, cotton, stylish"
              />
              <TextAreaField
                label="Related Product IDs"
                name="relatedProducts"
                value={formData.relatedProducts}
                onChange={handleChange}
                placeholder="Comma separated product ids"
                rows={4}
              />
            </div>
          </Section>

          <Section
            icon={<ImageIcon className="h-5 w-5 text-gray-700" />}
            title="Product Images"
            subtitle={`Total maximum ${MAX_IMAGES} images allowed.`}
          >
            {existingImages.length > 0 && (
              <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {existingImages.map((image) => (
                  <div
                    key={image.public_id}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                  >
                    <img
                      src={image.url}
                      alt="product"
                      className="h-36 w-full object-cover"
                    />
                    <div className="p-3">
                      <button
                        type="button"
                        onClick={() => handleRemoveExistingImage(image.public_id)}
                        disabled={mediaLoading === image.public_id}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                      >
                        {mediaLoading === image.public_id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center transition hover:border-gray-400 hover:bg-gray-100">
              <Upload className="mb-3 h-8 w-8 text-gray-500" />
              <span className="text-sm font-semibold text-gray-700">
                Upload New Images
              </span>
              <span className="mt-1 text-xs text-gray-500">
                JPG, PNG, WEBP supported • Remaining {MAX_IMAGES - existingImages.length} slot(s)
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleNewImagesChange}
                className="hidden"
              />
            </label>

            {newImagePreviews.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {newImagePreviews.map((src, index) => (
                  <div
                    key={index}
                    className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                  >
                    <img
                      src={src}
                      alt={`new-preview-${index}`}
                      className="h-36 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-600 shadow transition hover:bg-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          <Section
            icon={<Video className="h-5 w-5 text-gray-700" />}
            title="Product Videos"
            subtitle={`Total maximum ${MAX_VIDEOS} videos allowed.`}
          >
            {existingVideos.length > 0 && (
              <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {existingVideos.map((video) => (
                  <div
                    key={video.public_id}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm"
                  >
                    <video
                      src={video.url}
                      controls
                      className="h-56 w-full object-cover"
                    />
                    <div className="bg-white p-3">
                      <button
                        type="button"
                        onClick={() => handleRemoveExistingVideo(video.public_id)}
                        disabled={mediaLoading === video.public_id}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                      >
                        {mediaLoading === video.public_id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                        Remove Video
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center transition hover:border-gray-400 hover:bg-gray-100">
              <Upload className="mb-3 h-8 w-8 text-gray-500" />
              <span className="text-sm font-semibold text-gray-700">
                Upload New Videos
              </span>
              <span className="mt-1 text-xs text-gray-500">
                MP4, MOV, WEBM supported • Remaining {MAX_VIDEOS - existingVideos.length} slot(s)
              </span>
              <input
                type="file"
                accept="video/*"
                multiple
                onChange={handleNewVideosChange}
                className="hidden"
              />
            </label>

            {newVideoPreviews.length > 0 && (
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {newVideoPreviews.map((src, index) => (
                  <div
                    key={index}
                    className="relative overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm"
                  >
                    <video
                      src={src}
                      controls
                      className="h-56 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewVideo(index)}
                      className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-600 shadow transition hover:bg-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Section>
        </div>

        <div className="space-y-6">
          <section className="sticky top-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-gray-100 p-2">
                <Layers3 className="h-5 w-5 text-gray-700" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Publish Settings
                </h2>
                <p className="text-sm text-gray-500">
                  Product visibility aur status control karo.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <CheckboxField
                label="Featured Product"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={handleChange}
              />
              <CheckboxField
                label="Active Product"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4">
              <h3 className="text-sm font-semibold text-gray-800">
                Quick Summary
              </h3>
              <div className="mt-3 space-y-2 text-sm text-gray-600">
                <p>
                  <span className="font-medium text-gray-800">Name:</span>{" "}
                  {formData.name || "—"}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Category:</span>{" "}
                  {formData.category || "—"}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Sub Category:</span>{" "}
                  {formData.subCategory || "—"}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Price:</span> ₹
                  {formData.price || 0}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Sale Price:</span>{" "}
                  ₹{formData.salePrice || 0}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Stock:</span>{" "}
                  {formData.stock || 0}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Images:</span>{" "}
                  {totalImagesCount}/{MAX_IMAGES}
                </p>
                <p>
                  <span className="font-medium text-gray-800">Videos:</span>{" "}
                  {totalVideosCount}/{MAX_VIDEOS}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="submit"
                disabled={submitLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Updating Product...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Update Product
                  </>
                )}
              </button>

              <Link
                to="/admin/products"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Products
              </Link>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
};

export default EditProductForm;

const Section = ({ icon, title, subtitle, children }) => (
  <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
    <div className="mb-5 flex items-center gap-3">
      <div className="rounded-xl bg-gray-100 p-2">{icon}</div>
      <div>
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
    </div>
    {children}
  </section>
);

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
      />
    </div>
  );
};

const TextAreaField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
      />
    </div>
  );
};

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  disabled = false,
  required = false,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100 disabled:cursor-not-allowed disabled:bg-gray-100"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

const CheckboxField = ({ label, name, checked, onChange }) => {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
      <span className="text-sm font-semibold text-gray-700">{label}</span>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-400"
      />
    </label>
  );
};