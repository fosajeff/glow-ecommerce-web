import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import OrderDetailsSection from "@/sections/account/orderDetails";
import React from "react";

const OrderDetailsPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Order Details" />
      <OrderDetailsSection />
      <Footer />
    </>
  );
};

export default OrderDetailsPage;
