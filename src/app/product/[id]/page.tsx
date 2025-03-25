import PageHeader from "@/components/shared/pageHeader";
import ProductDetails from "@/sections/productDetails/productDetails";
import React from "react";

const ProductDetailsPage = () => {
  return (
    <>
      <PageHeader
        title="Product Details"
        pages={["Shop", "Bath & Body", "Body Wash", "Product Details"]}
      />
      <ProductDetails />
    </>
  );
};

export default ProductDetailsPage;
