"use client";

import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import OrderDetailsSection from "@/sections/account/orderDetails";
import { Box, Spinner } from "@chakra-ui/react";
import { useSearchParams } from "next/navigation";
import React, { Suspense } from "react";

// Create a separate component for the content that uses useSearchParams
const OrderDetailsContent = () => {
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

// Main page component with Suspense boundary
const OrderDetailsPage = () => {
  return (
    <Suspense
      fallback={
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minH="100vh"
        >
          <Spinner borderWidth="4px" color="primary" size={"xl"} />
        </Box>
      }
    >
      <OrderDetailsContent />
    </Suspense>
  );
};

export default OrderDetailsPage;
