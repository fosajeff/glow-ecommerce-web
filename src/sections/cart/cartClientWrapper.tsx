"use client";

import dynamic from "next/dynamic";
import { VStack } from "@chakra-ui/react";
import LoadingItem from "@/components/shared/loadingItem";

const CartSection = dynamic(() => import("@/sections/cart/cart"), {
  ssr: false,
  loading: () => (
    <VStack color="primary" height={"50vh"} justify={"center"}>
      <LoadingItem>Loading cart...</LoadingItem>
    </VStack>
  ),
});

export default CartSection;
