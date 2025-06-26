import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import AccountSection from "@/sections/account/account";
import dynamic from "next/dynamic";
import React from "react";

// const AccountSection = dynamic(() => import("@/sections/account/account"), {
//   ssr: false,
// });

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
