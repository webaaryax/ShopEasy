import React, { useState } from "react";

const ProductImages = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(images?.[0]?.url || "");

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        {selectedImage ? (
          <img
            src={selectedImage}
            alt="Selected product"
            className="h-125 w-full object-cover"
          />
        ) : (
          <div className="flex h-125 items-center justify-center bg-gray-100 text-sm font-medium text-gray-400">
            No Image Available
          </div>
        )}
      </div>

      {images.length > 0 ? (
        <div className="grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={image.public_id || index}
              type="button"
              onClick={() => setSelectedImage(image.url)}
              className={`overflow-hidden rounded-2xl border bg-white ${
                selectedImage === image.url
                  ? "border-gray-900 ring-2 ring-gray-200"
                  : "border-gray-200"
              }`}
            >
              <img
                src={image.url}
                alt={`Product ${index + 1}`}
                className="h-24 w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ProductImages;