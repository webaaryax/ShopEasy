import React from "react";

const Map = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Our Location</h2>
      <p className="mt-2 text-sm text-gray-500">
        Visit our office or warehouse location.
      </p>

      <div className="mt-6 overflow-hidden rounded-3xl border border-gray-200">
        <iframe
          title="Store Location"
          src="https://www.google.com/maps?q=Jodhpur,India&z=13&output=embed"
          width="100%"
          height="420"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default Map;