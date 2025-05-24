import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import NatureOwnGlow from "@/sections/aboutUs/company/naturesOwn";
import OurLocation from "@/sections/aboutUs/company/ourLocation";
import RedefinigBeauty from "@/sections/aboutUs/company/redefinigBeauty";
import SkincareBeauty from "@/sections/aboutUs/company/skincare";
import React from "react";

const CompanyPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Company" pages={["About Us", "Company"]} />
      <RedefinigBeauty />
      <SkincareBeauty />
      <NatureOwnGlow />
      <OurLocation />
      <Footer />
    </>
  );
};

export default CompanyPage;
