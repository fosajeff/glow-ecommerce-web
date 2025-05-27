import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import OrdersSection from "@/sections/account/orders";
import RelatedProducts from "@/sections/relatedProducts";
import React from "react";

type Props = {};

const OrdersPage = (props: Props) => {
  return (
    <>
      <Header />
      <PageHeader title="My Orders" />
      <OrdersSection />
      <RelatedProducts title="More products for you" />
      <Footer />
    </>
  );
};

export default OrdersPage;
