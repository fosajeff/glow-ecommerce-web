import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import VerifyBookingSection from "@/sections/verifyBooking";
import React from "react";

const VerifyBookingPage = () => {
  return (
    <>
      <Header />
      <PageHeader title="Verify Booking" pages={["Orders", "Verify Booking"]} />
      <VerifyBookingSection />
      <Footer />
    </>
  );
};

export default VerifyBookingPage;
