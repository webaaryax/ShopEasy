import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { getProductsApi } from "../../services/productApi";
import ProductCard from "../products/ProductCard";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getProductsApi({
        isFeatured: "true",
        page: 1,
        limit: 8,
        sort: "newest",
      });

      const data = response?.data;

      if (data?.success) {
        setProducts(data.products || []);
      } else {
        setError("Failed to load featured products");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while fetching featured products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  return (
    <section>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gray-700">
            <Sparkles className="h-4 w-4" />
            Featured Collection
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Handpicked Featured Products
          </h2>

          <p className="mt-3 text-base leading-8 text-gray-600">
            Discover our featured selection of premium products chosen for
            quality, value, and customer demand.
          </p>
        </div>

        <Link
          to="/products?isFeatured=true&page=1"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-gray-900"
        >
          View All Featured
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {error ? (
        <div className="rounded-3xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {[...Array(8)].map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="h-64 animate-pulse bg-gray-100" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-24 animate-pulse rounded bg-gray-100" />
                <div className="h-5 w-3/4 animate-pulse rounded bg-gray-100" />
                <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
                <div className="h-10 w-full animate-pulse rounded-2xl bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      ) : !products.length ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">
            No featured products available
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Featured products add karne ke baad yahan show honge.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedProducts;