import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import PrivacyPolicySection from "@/sections/privacy-policy/privacyPolicy";
import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Privacy Policy" />
      <PrivacyPolicySection />
      <Footer />
    </>
  );
};

export default PrivacyPolicyPage;
