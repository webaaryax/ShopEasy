import React from "react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Verified Customer",
    message:
      "The shopping experience was smooth and the product quality was excellent. Delivery was also very fast, which made the experience even better.",
    rating: 5,
  },
  {
    name: "Priya Verma",
    role: "Happy Buyer",
    message:
      "I really loved the clean website design and easy checkout process. The support team was helpful and my order arrived in perfect condition.",
    rating: 5,
  },
  {
    name: "Rohit Mehta",
    role: "Regular Customer",
    message:
      "This store has become one of my favorites. Great offers, trusted service, and a very professional shopping experience from start to finish.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section>
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Customer Testimonials
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          What Our Customers Say
        </h2>
        <p className="mt-3 text-base leading-8 text-gray-600">
          Real experiences from customers who trust our store for quality
          products, smooth shopping, and reliable service.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {testimonials.map((item) => (
          <div
            key={item.name}
            className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="inline-flex rounded-2xl bg-gray-100 p-3 text-gray-700">
                <Quote className="h-5 w-5" />
              </div>

              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>

            <p className="text-sm leading-8 text-gray-600">“{item.message}”</p>

            <div className="mt-6 border-t border-gray-100 pt-5">
              <h3 className="text-base font-bold text-gray-900">{item.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;