import React from "react";
import { Link } from "react-router-dom";
import { Eye, ShoppingCart, Star } from "lucide-react";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const imageUrl = product?.images?.[0]?.url || "";
  const finalPrice =
    product?.salePrice && product.salePrice > 0 ? product.salePrice : product.price;
  const hasDiscount =
    product?.salePrice && product.salePrice > 0 && product.salePrice < product.price;

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden bg-gray-100">
        <Link to={`/product/${product._id}`}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-64 items-center justify-center text-sm font-medium text-gray-400">
              No Image
            </div>
          )}
        </Link>

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {product?.isFeatured ? (
            <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          ) : null}

          {hasDiscount ? (
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
              Sale
            </span>
          ) : null}

          {product?.stock <= 0 ? (
            <span className="rounded-full bg-gray-700 px-3 py-1 text-xs font-semibold text-white">
              Out of Stock
            </span>
          ) : null}
        </div>

        <div className="absolute right-4 top-4 opacity-0 transition duration-300 group-hover:opacity-100">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition hover:bg-gray-900 hover:text-white"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="truncate text-xs font-semibold uppercase tracking-wider text-gray-500">
            {product?.category || "Category"}
          </p>

          <div className="inline-flex items-center gap-1 text-xs font-medium text-amber-600">
            <Star className="h-3.5 w-3.5 fill-current" />
            {product?.averageRating?.toFixed?.(1) || "0.0"}
          </div>
        </div>

        <Link to={`/products/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-14 text-lg font-semibold text-gray-900 transition hover:text-gray-700">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
          {product.shortDescription || "Premium product for your collection."}
        </p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gray-900">₹{finalPrice}</span>
              {hasDiscount ? (
                <span className="text-sm text-gray-400 line-through">
                  ₹{product.price}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs text-gray-500">
              {product.stock > 0 ? `${product.stock} in stock` : "Currently unavailable"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="inline-flex items-center gap-2 rounded-2xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;