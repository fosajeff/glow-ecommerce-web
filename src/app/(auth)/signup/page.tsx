import SignupSection from "@/sections/auth/signup";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Create Account | Jenny's Glow - Skincare & Body Care Essentials",
  description:
    "Join Jenny's Glow to enjoy personalized skincare recommendations, track your orders, and get access to exclusive body care offers. Sign up today for a better beauty shopping experience.",
  keywords: [
    "Jenny's Glow sign up",
    "create skincare account",
    "beauty products registration",
    "join skincare community",
    "body care offers",
    "skincare membership",
    "register beauty account",
  ],
  robots: "index, follow",
  openGraph: {
    title: "Create Account | Jenny's Glow - Skincare & Body Care Essentials",
    description:
      "Sign up for a Jenny's Glow account to unlock personalized skincare tips, exclusive deals, and order tracking. Start your beauty journey today.",
    url: "https://jennysglow.com/signup",
    siteName: "Jenny's Glow",
    type: "website",
  },
};

const SignUpPage = () => {
  return (
    <>
      <SignupSection />
    </>
  );
};

export default SignUpPage;
