import React from "react";
import FeaturedProducts from "../components/home/FeaturedProducts.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import Newsletter from "../components/home/Newsletter.jsx";
import ProductCategories from "../components/home/ProductCategories.jsx";
import SaleOffers from "../components/home/SaleOffers.jsx";
import Testimonials from "../components/home/Testimonials.jsx";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ProductCategories />
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <FeaturedProducts />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SaleOffers />
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Testimonials />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Newsletter />
      </section>
    </div>
  );
};

export default HomePage;