import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../components/products/Breadcrumbs";
import ProductDescription from "../components/productDetails/ProductDescription";
import ProductImages from "../components/productDetails/ProductImages";
import ProductInfo from "../components/productDetails/ProductInfo";
import ProductReviews from "../components/productDetails/ProductReviews";
import ProductSpecifications from "../components/productDetails/ProductSpecifications";
import ProductVideo from "../components/productDetails/ProductVideo";
import RelatedProducts from "../components/productDetails/RelatedProducts";
import { getProductByIdApi } from "../services/productApi";

const ProductDetailsPage = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getProductByIdApi(id);
      const data = response?.data;

      if (data?.success) {
        setProduct(data.product);
      } else {
        setError("Failed to load product");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong while fetching product"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="animate-pulse rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="h-125 rounded-3xl bg-gray-100" />
              <div className="space-y-4">
                <div className="h-8 w-2/3 rounded bg-gray-100" />
                <div className="h-5 w-1/3 rounded bg-gray-100" />
                <div className="h-24 w-full rounded bg-gray-100" />
                <div className="h-12 w-40 rounded bg-gray-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-red-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
            <p className="mt-3 text-sm text-red-600">{error || "Unable to load product"}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Products", to: "/products" },
              { label: product.name },
            ]}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <ProductImages images={product.images || []} />
          <ProductInfo product={product} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-8">
            <ProductDescription
              description={product.description}
              shortDescription={product.shortDescription}
            />

            <ProductSpecifications specifications={product.specifications || []} />

            <ProductReviews
              reviews={product.reviews || []}
              averageRating={product.averageRating || 0}
              numReviews={product.numReviews || 0}
            />
          </div>

          <div className="space-y-8">
            <ProductVideo videos={product.videos || []} />
          </div>
        </div>

        <div className="mt-10">
          <RelatedProducts products={product.relatedProducts || []} />
        </div>
      </section>
    </div>
  );
};

export default ProductDetailsPage;