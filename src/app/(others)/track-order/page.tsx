import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import TrackOrderSection from "@/sections/trackOrder";
import React from "react";

const TrackOrderPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Track Orders" pages={["Orders", "Track Order"]} />
      <TrackOrderSection />
      <Footer />
    </>
  );
};

export default TrackOrderPage;
