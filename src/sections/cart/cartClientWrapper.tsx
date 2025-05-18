"use client";

import dynamic from "next/dynamic";
import { Spinner, Text, VStack } from "@chakra-ui/react";

const CartSection = dynamic(() => import("@/sections/cart/cart"), {
  ssr: false,
  loading: () => (
    <VStack color="primary" height={"50vh"} justify={"center"}>
      <Spinner borderWidth="4px" color="primary" size={"xl"} />
      <Text color="primary" fontWeight={600} fontSize={"24px"}>
        Loading cart...
      </Text>
    </VStack>
  ),
});

export default CartSection;
