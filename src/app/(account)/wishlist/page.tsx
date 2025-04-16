import PageHeader from "@/components/shared/pageHeader";
import WishlistSection from "@/sections/account/wishlist";
import React from "react";

type Props = {};

const WishlistPage = (props: Props) => {
  return (
    <>
      <PageHeader title="Wishlist" />
      <WishlistSection />
    </>
  );
};

export default WishlistPage;
