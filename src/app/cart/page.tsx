import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import PageHeader from "@/components/shared/pageHeader";
import CartSection from "@/sections/cart/cart";
import React from "react";

const CartPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Cart" />
      <CartSection />
      <Footer />
    </>
  );
};

export default CartPage;
