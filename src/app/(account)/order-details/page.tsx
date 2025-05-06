"use client";

import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import OrderDetailsSection from "@/sections/account/orderDetails";
import { Box } from "@chakra-ui/react";
import { useSearchParams } from "next/navigation";
import React from "react";

type Props = {};

const OrderDetailsPage = (props: Props) => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");

  if (!orderId) {
    return <Box>No order ID provided</Box>;
  }

  return (
    <>
      <Header />
      <PageHeader title="Order Details" />
      <OrderDetailsSection orderId={orderId} />
      <Footer />
    </>
  );
};

export default OrderDetailsPage;
