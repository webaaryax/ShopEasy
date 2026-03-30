import React, { useEffect, useMemo, useState } from "react";

import Breadcrumbs from "../components/products/Breadcrumbs.jsx";
import Pagination from "../components/products/Pagination.jsx";
import ProductFilterSidebar from "../components/products/ProductFilterSidebar.jsx";
import ProductGrid from "../components/products/ProductGrid.jsx";
import ProductSortingDropdown from "../components/products/ProductSortingDropdown.jsx";
import { useSearchParams } from "react-router-dom";
import { getProductsApi } from "../services/productApi";

const LIMIT = 9;

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [pageData, setPageData] = useState({
    page: 1,
    pages: 1,
    totalProducts: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const filters = useMemo(() => {
    return {
      page: searchParams.get("page") || "1",
      sort: searchParams.get("sort") || "newest",
      category: searchParams.get("category") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      isFeatured: searchParams.get("isFeatured") || "",
      stock: searchParams.get("stock") || "",
    };
  }, [searchParams]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value === "" || value === null || value === undefined) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    if (key !== "page") {
      params.set("page", "1");
    }

    setSearchParams(params);
  };

  const handleResetFilters = () => {
    setSearchParams({ page: "1", sort: "newest" });
  };

  const handlePageChange = (newPage) => {
    updateParam("page", String(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page: Number(filters.page) || 1,
        limit: LIMIT,
        sort: filters.sort,
      };

      if (filters.category) params.category = filters.category;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.isFeatured) params.isFeatured = filters.isFeatured;

      const response = await getProductsApi(params);
      const data = response?.data;

      if (!data?.success) {
        setError("Failed to load products");
        return;
      }

      let filteredProducts = data.products || [];

      if (filters.stock === "in") {
        filteredProducts = filteredProducts.filter((item) => item.stock > 0);
      }

      if (filters.stock === "out") {
        filteredProducts = filteredProducts.filter((item) => item.stock <= 0);
      }

      setProducts(filteredProducts);
      setPageData({
        page: data.page || 1,
        pages: data.pages || 1,
        totalProducts: data.totalProducts || 0,
      });
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while fetching products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [
    filters.page,
    filters.sort,
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    filters.isFeatured,
    filters.stock,
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
              Shop Collection
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Discover Premium Products
            </h1>
            <p className="mt-3 text-base text-gray-600">
              Explore curated products with smart filters, clean layout and a fast
              shopping experience.
            </p>
          </div>

          <div className="mt-6">
            <Breadcrumbs items={[{ label: "Products" }]} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[300px_minmax(0,1fr)]">
          <div>
            <ProductFilterSidebar
              filters={filters}
              onChange={updateParam}
              onReset={handleResetFilters}
            />
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    All Products
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {pageData.totalProducts} products found
                  </p>
                </div>

                <ProductSortingDropdown
                  value={filters.sort}
                  onChange={(value) => updateParam("sort", value)}
                />
              </div>
            </div>

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            ) : null}

            <ProductGrid products={products} loading={loading} />

            <Pagination
              page={Number(filters.page) || 1}
              pages={pageData.pages || 1}
              totalItems={pageData.totalProducts}
              limit={LIMIT}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
