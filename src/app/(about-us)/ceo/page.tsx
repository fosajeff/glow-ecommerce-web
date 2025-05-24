import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import EarlyLife from "@/sections/aboutUs/ceo/earlyLife";
import OurCEO from "@/sections/aboutUs/ceo/ourCeo";
import OurProduct from "@/sections/aboutUs/ceo/ourProduct";
import React from "react";

const CEOPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Company" pages={["About Us", "CEO"]} />
      <OurCEO />
      <EarlyLife />
      <OurProduct />
      <Footer />
    </>
  );
};

export default CEOPage;
