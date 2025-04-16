import PageHeader from "@/components/shared/pageHeader";
import AddressesSection from "@/sections/account/addresses";
import React from "react";

type Props = {};

const AddressesPage = (props: Props) => {
  return (
    <>
      <PageHeader title="Addresses" />
      <AddressesSection />
    </>
  );
};

export default AddressesPage;
