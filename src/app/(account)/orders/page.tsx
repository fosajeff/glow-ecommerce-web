import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import OrdersSection from "@/sections/account/orders";
import React from "react";

type Props = {};

const OrdersPage = (props: Props) => {
  return (
    <>
      <Header />
      <PageHeader title="My Orders" />
      <OrdersSection />
      <Footer />
    </>
  );
};

export default OrdersPage;
