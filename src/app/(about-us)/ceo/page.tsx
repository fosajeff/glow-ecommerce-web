import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import OurProduct from "@/sections/aboutUs/ceo/ourProduct";
import React from "react";

const CEOPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Company" pages={["About Us", "CEO"]} />
      {/* <OurCEO />
      <EarlyLife /> */}
      <OurProduct />
      <Footer />
    </>
  );
};

export default CEOPage;
