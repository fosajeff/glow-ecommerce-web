import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import AccountSection from "@/sections/account/account";
import React from "react";

const AccountPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Account Details" />
      <AccountSection />
      <Footer />
    </>
  );
};

export default AccountPage;
