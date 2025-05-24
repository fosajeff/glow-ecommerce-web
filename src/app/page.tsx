import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import { getProductCategoriesFn } from "@/features/product/productApi";
import BestSellingProducts from "@/sections/home/bestSelling";
import CustomerReviews from "@/sections/home/customerReviews";
import FeaturedProducts from "@/sections/home/featuredProducts";
import HeroSection from "@/sections/home/hero";
import Partners from "@/sections/home/partners";
import ProductCategories from "@/sections/home/productCategories";
import React from "react";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <ProductCategories />
      <BestSellingProducts />
      <CustomerReviews />
      <Partners />
      <Footer />
    </>
  );
}
