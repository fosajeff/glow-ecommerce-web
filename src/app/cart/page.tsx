import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import PageHeader from "@/components/shared/pageHeader";
import React from "react";
import CartSection from "@/sections/cart/cartClientWrapper";
import RelatedProducts from "@/sections/relatedProducts";

const CartPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Cart" />
      <CartSection />
      <RelatedProducts title="More products for you" />
      <Footer />
    </>
  );
};

export default CartPage;
