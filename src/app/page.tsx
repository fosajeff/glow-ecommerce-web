import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import BestSellingProducts from "@/sections/home/bestSelling";
import CustomerReviews from "@/sections/home/customerReviews";
import FeaturedProducts from "@/sections/home/featuredProducts";
import HeroSection from "@/sections/home/hero";
import Partners from "@/sections/home/partners";
import ProductCategories from "@/sections/home/productCategories";
import React from "react";
import { Metadata } from "next";
import Discount from "@/sections/home/discount";
// import SlideAdvert from "@/components/home/slideAdvert";
import HomePageWithModal from "@/components/home/HomePageWithModal";

export const metadata: Metadata = {
  title: "Premium Skincare & Body care Products | Jenny's Glow",
  description:
    "Discover our collection of high-quality skincare and body care products. Wholesale prices, natural ingredients!",
  keywords: [
    "skincare",
    "body care",
    "beauty products",
    "wholesale cosmetics",
    "Nigerian skincare",
    "natural beauty",
    "luxury bath products",
  ],
  openGraph: {
    title: "Premium Beauty Products | Jenny's Glow",
    description: "Discover our collection of skincare and body care essentials",
    url: "https://jennysglowng.com",
    type: "website",
    images: [
      {
        url: "https://jennysglowng.com/images/home-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Jenny's Glow Product Collection",
      },
    ],
    siteName: "Jenny's Glow",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Beauty Products | Jenny's Glow",
    description: "Discover our collection of skincare and body care essentials",
    images: ["https://jennysglowng.com/images/home-twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://jennysglowng.com",
  },
};

export default function Home() {
  return (
    <HomePageWithModal>
      <Header />
      <HeroSection />
      <FeaturedProducts />
      <ProductCategories />
      <BestSellingProducts />
      <Discount />
      {/* <SlideAdvert /> */}
      <CustomerReviews />
      <Partners />
      <Footer />
    </HomePageWithModal>
  );
}
