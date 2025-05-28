// "use client";

import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import WishlistSection from "@/sections/account/wishlist";
import RelatedProducts from "@/sections/relatedProducts";
import React from "react";

type Props = {};

const WishlistPage = (props: Props) => {
  return (
    <>
      <Header />
      <PageHeader title="Wishlist" />
      <WishlistSection />
      <RelatedProducts title="More products for you" />
      <Footer />
    </>
  );
};

export default WishlistPage;
