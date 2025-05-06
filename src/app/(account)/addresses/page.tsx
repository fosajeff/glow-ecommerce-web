import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import AddressesSection from "@/sections/account/addresses";
import React from "react";

type Props = {};

const AddressesPage = (props: Props) => {
  return (
    <>
      <Header />
      <PageHeader title="Addresses" />
      <AddressesSection />
      <Footer />
    </>
  );
};

export default AddressesPage;
