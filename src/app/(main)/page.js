"use client";

import { Toaster } from "react-hot-toast";

import Banner from "../../components/Banner";
import FeaturedCategories from "../../components/Home/FeaturedCategories";
import DealOfTheDays from "../../components/Home/DealOfTheDays";
import TrainingPromo from "../../components/Home/TrainingPromo";
import TestimonialSection from "../../components/Home/TestimonialSection";

export default function Home() {
  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{ duration: 3000 }}
      />

      {/* UI Sections */}
      <Banner />

      {/* Add semantic wrapper */}
      <section>
        <h2 className="sr-only">Featured Fitness Categories</h2>
        <FeaturedCategories />
      </section>

      <section>
        <h2 className="sr-only">Best Deals on Gym Supplements and Equipments</h2>
        <DealOfTheDays />
      </section>

      <section>
        <h2 className="sr-only">Fitness Nutrition and Energy Plans</h2>
        <TrainingPromo />
      </section>

      <section>
        <h2 className="sr-only">Customer Reviews & Testimonials</h2>
        <TestimonialSection />
      </section>
    </>
  );
}