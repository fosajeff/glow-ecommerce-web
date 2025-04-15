import PageHeader from "@/components/shared/pageHeader";
import CartSection from "@/sections/cart/cart";
import React from "react";

const CartPage = () => {
  return (
    <>
      <PageHeader title="Cart" />
      <CartSection />
    </>
  );
};

export default CartPage;
