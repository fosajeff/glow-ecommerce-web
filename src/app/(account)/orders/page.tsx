import PageHeader from "@/components/shared/pageHeader";
import OrdersSection from "@/sections/account/orders";
import React from "react";

type Props = {};

const OrdersPage = (props: Props) => {
  return (
    <>
      <PageHeader title="My Orders" />
      <OrdersSection />
    </>
  );
};

export default OrdersPage;
