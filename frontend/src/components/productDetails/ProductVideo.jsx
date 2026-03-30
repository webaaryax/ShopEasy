import React from "react";
import { Video } from "lucide-react";

const ProductVideo = ({ videos = [] }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-gray-100 p-3">
          <Video className="h-5 w-5 text-gray-700" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Product Video</h2>
          <p className="text-sm text-gray-500">Watch product preview and demo</p>
        </div>
      </div>

      {!videos.length ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-sm font-medium text-gray-500">
          No product video available.
        </div>
      ) : (
        <div className="space-y-4">
          {videos.map((video, index) => (
            <div
              key={video.public_id || index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-black"
            >
              <video
                src={video.url}
                controls
                className="h-64 w-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductVideo;