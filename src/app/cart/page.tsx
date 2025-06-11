import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import PageHeader from "@/components/shared/pageHeader";
import React from "react";
import CartSection from "@/sections/cart/cartClientWrapper";
import RelatedProducts from "@/sections/relatedProducts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Shopping Cart | Jenny's Glow",
  description:
    "Review and manage items in your cart. Shop our wholesale deals and get amazing discounts!",
  keywords: ["shopping cart", "checkout", "ecommerce", "Jenny's Glow"],
  openGraph: {
    title: "Your Cart | Jenny's Glow",
    description: "Secure checkout process",
    images: [{ url: "/product2.webp" }],
  },
};

export async function generateStaticParams() {
  return [{ tab: "shopping" }, { tab: "shipping" }];
}

const CartPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) => {
  const params = await searchParams;
  return (
    <>
      <Header />
      <PageHeader title="Cart" />
      <CartSection tab={params.tab || "shopping"} />
      <RelatedProducts title="More products for you" />
      <Footer />
    </>
  );
};

export default CartPage;
