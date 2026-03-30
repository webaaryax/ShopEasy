import React, { useMemo, useState } from "react";
import { ShoppingCart, Star, Tag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import QuantitySelector from "./QuantitySelector";

const ProductInfo = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const finalPrice = useMemo(() => {
    return product?.salePrice && product.salePrice > 0
      ? product.salePrice
      : product.price;
  }, [product]);

  const hasDiscount =
    product?.salePrice &&
    product.salePrice > 0 &&
    product.salePrice < product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        {product?.isFeatured ? (
          <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
            Featured
          </span>
        ) : null}

        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
          {product?.category || "Category"}
        </span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        {product.name}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-gray-500">
        <div className="inline-flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-current text-amber-500" />
          <span className="font-medium text-gray-700">
            {product?.averageRating?.toFixed?.(1) || "0.0"}
          </span>
          <span>({product?.numReviews || 0} reviews)</span>
        </div>

        <div>
          Brand: <span className="font-semibold text-gray-800">{product?.brand || "—"}</span>
        </div>
      </div>

      <div className="mt-6 flex items-end gap-3">
        <span className="text-4xl font-bold text-gray-900">₹{finalPrice}</span>
        {hasDiscount ? (
          <span className="pb-1 text-lg text-gray-400 line-through">
            ₹{product.price}
          </span>
        ) : null}
      </div>

      <p className="mt-5 text-sm leading-7 text-gray-600">
        {product?.shortDescription || "No short description available."}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InfoItem label="Stock" value={product?.stock > 0 ? `${product.stock} available` : "Out of stock"} />
        <InfoItem label="Sub Category" value={product?.subCategory || "—"} />
        <InfoItem label="SKU" value={product?.sku || "—"} />
        <InfoItem label="Weight" value={product?.weight ? `${product.weight} kg` : "—"} />
      </div>

      {product?.tags?.length ? (
        <div className="mt-6">
          <p className="mb-3 text-sm font-semibold text-gray-700">Tags</p>
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700"
              >
                <Tag className="h-3.5 w-3.5" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-8">
        <QuantitySelector
          quantity={quantity}
          setQuantity={setQuantity}
          stock={product?.stock || 0}
        />
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={product?.stock <= 0}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        <ShoppingCart className="h-4 w-4" />
        {product?.stock > 0 ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
};

export default ProductInfo;

const InfoItem = ({ label, value }) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-gray-900">{value}</p>
    </div>
  );
};