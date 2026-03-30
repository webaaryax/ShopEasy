import React from "react";
import { Link } from "react-router-dom";
import { Package } from "lucide-react";

const ProductList = ({ products = [] }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-gray-100 p-3">
          <Package className="h-5 w-5 text-gray-700" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Ordered Products</h3>
          <p className="text-sm text-gray-500">
            List of products included in this order.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {products.map((item, index) => {
          const productSlug = item?.product?.slug;
          const imageUrl =
            item?.image || item?.product?.images?.[0]?.url || "";

          return (
            <div
              key={`${item?.product?._id || item.name}-${index}`}
              className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center"
            >
              <div className="h-24 w-24 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                    No Image
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                {productSlug ? (
                  <Link to={`/products/${productSlug}`}>
                    <h4 className="truncate text-lg font-semibold text-gray-900 transition hover:text-gray-700">
                      {item.name}
                    </h4>
                  </Link>
                ) : (
                  <h4 className="truncate text-lg font-semibold text-gray-900">
                    {item.name}
                  </h4>
                )}

                <div className="mt-2 flex flex-wrap gap-3 text-sm text-gray-500">
                  <span>Qty: {item.quantity}</span>
                  <span>Price: ₹{item.price}</span>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Total
                </p>
                <p className="mt-1 text-xl font-bold text-gray-900">
                  ₹{item.quantity * item.price}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;