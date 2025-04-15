import PageHeader from "@/components/shared/pageHeader";
import ShopSection from "@/sections/shop/shop";
import React from "react";

const ShopPage = () => {
  return (
    <>
      <PageHeader
        title="Cleansers & Toners"
        pages={["Shop", "Skincare", "Cleansers"]}
      />
      <ShopSection />
    </>
  );
};

export default ShopPage;
