import React from "react";
import { Award, BadgeCheck, Star, Trophy } from "lucide-react";

const Awards = () => {
  const items = [
    {
      icon: <Award className="h-6 w-6" />,
      title: "Trusted Shopping Experience",
      text: "Recognized by customers for delivering a smooth and reliable online shopping experience.",
    },
    {
      icon: <BadgeCheck className="h-6 w-6" />,
      title: "Quality Assurance",
      text: "Known for maintaining strong product quality standards and transparent shopping policies.",
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Customer Satisfaction",
      text: "Rated highly by shoppers for support, convenience, and overall service quality.",
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Fast Delivery Excellence",
      text: "Appreciated for timely order processing and dependable delivery operations.",
    },
  ];

  return (
    <div>
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Recognition & Strengths
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          What Makes Our Store Stand Out
        </h2>
        <p className="mt-4 text-base leading-8 text-gray-600">
          We continue to grow by focusing on the things that matter most:
          customer trust, reliable service, better shopping experience, and
          product quality.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-gray-200 bg-gray-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-sm"
          >
            <div className="mb-4 inline-flex rounded-2xl bg-white p-3 text-gray-700 shadow-sm">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Awards;