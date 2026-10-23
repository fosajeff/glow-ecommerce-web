"use client";

import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import VerifyBookingSection from "@/sections/verifyBooking";
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";

const VerifyBookingContent = () => {
  const searchParams = useSearchParams();
  const prefillCode = searchParams.get("code") || "";
  const token = searchParams.get("token") || "";

  return (
    <>
      <Header />
      <PageHeader title="Manage My Booking" pages={["Orders", "Manage My Booking"]} />
      <VerifyBookingSection prefillCode={prefillCode} token={token} />
      <Footer />
    </>
  );
};

const VerifyBookingPage = () => {
  return (
    <Suspense fallback={null}>
      <VerifyBookingContent />
    </Suspense>
  );
};

export default VerifyBookingPage;
