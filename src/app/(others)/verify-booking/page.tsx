"use client";

import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import VerifyBookingSection from "@/sections/verifyBooking";
import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

// The email link carries the token in the #fragment, which browsers never send to servers
const readTokenFromHash = () => {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.hash.slice(1)).get("token") || "";
};

const VerifyBookingContent = () => {
  const searchParams = useSearchParams();
  const prefillCode = searchParams.get("code") || "";
  const [token] = useState(readTokenFromHash);

  // Take the token out of the address bar once it has been read. Keep Next's
  // history state, or the Back button stops working for this entry.
  useEffect(() => {
    if (!token) return;
    window.history.replaceState(
      window.history.state,
      "",
      window.location.pathname + window.location.search,
    );
  }, [token]);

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
