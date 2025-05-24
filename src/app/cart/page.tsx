import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import PageHeader from "@/components/shared/pageHeader";
import React from "react";
import CartSection from "@/sections/cart/cartClientWrapper";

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
