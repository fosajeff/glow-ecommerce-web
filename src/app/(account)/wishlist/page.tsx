// "use client";

import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import WishlistSection from "@/sections/account/wishlist";
import React from "react";

type Props = {};

const WishlistPage = (props: Props) => {
  return (
    <>
      <Header />
      <PageHeader title="Wishlist" />
      <WishlistSection />
      <Footer />
    </>
  );
};

export default WishlistPage;
