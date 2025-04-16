import PageHeader from "@/components/shared/pageHeader";
import AccountSection from "@/sections/account/account";
import React from "react";

const AccountPage = () => {
  return (
    <>
      <PageHeader title="Account Details" />
      <AccountSection />
    </>
  );
};

export default AccountPage;
