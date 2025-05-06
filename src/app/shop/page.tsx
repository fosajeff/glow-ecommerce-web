import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ShopSection from "@/sections/shop/shop";
import React from "react";

const ShopPage = () => {
  return (
    <>
      <Header />
      <PageHeader
        title="Cleansers & Toners"
        pages={["Shop", "Skincare", "Cleansers"]}
      />
      <ShopSection />
      <Footer />
    </>
  );
};

export default ShopPage;
