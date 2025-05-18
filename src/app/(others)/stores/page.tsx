import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import StoreSection from "@/sections/stores";
import React from "react";

const StorLocationPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Our Stores" />
      <StoreSection />
      <Footer />
    </>
  );
};

export default StorLocationPage;
