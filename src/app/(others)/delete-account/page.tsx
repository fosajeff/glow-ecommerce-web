"use client";

import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ShippingDisclaimer from "@/sections/disclaimer/shippingDisclaimer";
import DeleteAccountSection from "@/sections/delete-account/DeleteAccountSection";

export default function DeleteAccountPage() {
  return (
    <>
      <Header />
      <PageHeader title="Delete Account" />
      <DeleteAccountSection />
      <Footer />
    </>
  );
}
