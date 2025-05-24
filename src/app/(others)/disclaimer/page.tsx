import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import DisclaimerSection from "@/sections/disclaimer/disclaimer";
import ShippingDisclaimer from "@/sections/disclaimer/shippingDisclaimer";
import React from "react";

const DisclaimerPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Disclaimer" />
      <DisclaimerSection />
      <PageHeader
        title="Shipping Disclaimer"
        styles={{
          marginTop: 0,
        }}
      />
      <ShippingDisclaimer />
      <Footer />
    </>
  );
};

export default DisclaimerPage;
