import SignInSection from "@/sections/auth/signin";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Sign In | Jenny's Glow",
  description:
    "Access your Jenny's Glow account to manage your skincare orders and get personalized offers. Login securely and enjoy your shopping experience.",
  keywords: [
    "Jenny's Glow sign in",
    "skincare login",
    "body care account",
    "beauty product login",
    "track skincare order",
    "access beauty offers",
    "skincare store login",
  ],
};

const SignInPage = () => {
  return (
    <>
      <SignInSection />
    </>
  );
};

export default SignInPage;
