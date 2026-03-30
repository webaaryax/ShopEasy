import React from "react";
import { Star } from "lucide-react";

const ProductReviews = ({ reviews = [], averageRating = 0, numReviews = 0 }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Customer Reviews</h2>
          <p className="mt-1 text-sm text-gray-500">
            Feedback from customers who purchased this product
          </p>
        </div>

        <div className="text-right">
          <div className="inline-flex items-center gap-1 text-lg font-bold text-gray-900">
            <Star className="h-5 w-5 fill-current text-amber-500" />
            {averageRating?.toFixed?.(1) || "0.0"}
          </div>
          <p className="text-xs text-gray-500">{numReviews} review(s)</p>
        </div>
      </div>

      {!reviews.length ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-sm font-medium text-gray-500">
          No reviews yet.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review, index) => (
            <div
              key={`${review.user || review.name}-${index}`}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {review.name || "Anonymous"}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {review.createdAt
                      ? new Date(review.createdAt).toLocaleDateString("en-IN")
                      : "—"}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600">
                  <Star className="h-4 w-4 fill-current" />
                  {review.rating || 0}
                </div>
              </div>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {review.comment || "No comment provided."}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductReviews;