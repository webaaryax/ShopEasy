import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Box } from "lucide-react";

const LowStockAlerts = ({ products = [], loading = false }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gray-100 p-3">
            <AlertTriangle className="h-5 w-5 text-gray-700" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Low Stock Alerts</h3>
            <p className="text-sm text-gray-500">
              Products that need restocking soon.
            </p>
          </div>
        </div>

        <Link
          to="/admin/products"
          className="text-sm font-semibold text-gray-700 hover:text-gray-900"
        >
          View All
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="h-20 animate-pulse rounded-2xl bg-gray-100" />
          ))}
        </div>
      ) : !products.length ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
          <p className="text-sm font-medium text-gray-600">No low stock products</p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => {
            const imageUrl = product?.images?.[0]?.url || "";

            return (
              <div
                key={product._id}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4"
              >
                <div className="h-16 w-16 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Box className="h-5 w-5 text-gray-400" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {product.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {product.category || "No category"}
                  </p>
                </div>

                <div className="text-right">
                  <p
                    className={`text-sm font-bold ${
                      product.stock <= 0 ? "text-red-600" : "text-amber-600"
                    }`}
                  >
                    {product.stock <= 0 ? "Out of stock" : `${product.stock} left`}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    ₹{product.salePrice > 0 ? product.salePrice : product.price}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LowStockAlerts;