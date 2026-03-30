import React from "react";
import { Link } from "react-router-dom";
import {
  Pencil,
  Trash2,
  Star,
  Package,
  Eye,
  Box,
  BadgeIndianRupee,
} from "lucide-react";

const ProductList = ({ products = [], loading = false, onDelete }) => {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="animate-pulse p-6">
          <div className="mb-4 h-6 w-48 rounded bg-gray-200" />
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-16 rounded-xl bg-gray-100" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
          <Package className="h-8 w-8 text-gray-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">No products found</h3>
        <p className="mt-2 text-sm text-gray-500">
          Search ya filters change karke dobara try karo.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Product
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Category
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Price
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Stock
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Status
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Featured
              </th>
              <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {products.map((product) => {
              const imageUrl = product?.images?.[0]?.url || "";
              const finalPrice =
                product?.salePrice && product.salePrice > 0
                  ? product.salePrice
                  : product.price;

              return (
                <tr key={product._id} className="hover:bg-gray-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Box className="h-6 w-6 text-gray-400" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-gray-900">
                          {product.name}
                        </h3>
                        <p className="mt-1 truncate text-xs text-gray-500">
                          {product.brand || "No brand"}
                        </p>
                        <p className="mt-1 truncate text-xs text-gray-400">
                          {product.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="text-sm font-medium text-gray-800">
                      {product.category || "—"}
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {product.subCategory || "No sub category"}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 text-sm font-semibold text-gray-900">
                      <BadgeIndianRupee className="h-4 w-4" />
                      {finalPrice}
                    </div>

                    {product.salePrice > 0 && product.salePrice < product.price && (
                      <div className="mt-1 text-xs text-gray-500 line-through">
                        ₹{product.price}
                      </div>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        product.stock > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        product.isActive
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {product.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {product.isFeatured ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        Featured
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">No</span>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      

                      <Link
                        to={`/admin/product/edit/${product._id}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                        title="Edit product"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onDelete(product)}
                        className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
                        title="Delete product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;