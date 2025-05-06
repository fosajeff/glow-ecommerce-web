import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ProductDetails from "@/sections/productDetails/productDetails";
import React from "react";

export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }];
}

export const dynamic = "auto";

const ProductDetailsPage = () => {
  return (
    <>
      <Header />
      <PageHeader
        title="Product Details"
        pages={["Shop", "Bath & Body", "Body Wash", "Product Details"]}
      />
      <ProductDetails />
      <Footer />
    </>
  );
};

export default ProductDetailsPage;
