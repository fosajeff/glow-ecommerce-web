"use client";

import ShippingAndCheckout from "@/components/cart/shippingAndCheckout";
import ShoppingCart from "@/components/cart/shoppingCart";
import EmptyItem from "@/components/shared/emptyItem";
import LoadingItem from "@/components/shared/loadingItem";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { useCart } from "@/features/cart/useCart";
import { Flex, Tabs, useBreakpointValue, VStack } from "@chakra-ui/react";
import React, { useState } from "react";

const CartSection = () => {
  const [activeTab, setActiveTab] = useState<string | null>("Shopping");
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { totalItems, isLoading } = useCart();

  if (!isLoading && totalItems < 1)
    return (
      <Flex
        mt={{ base: "20px", md: "40px" }}
        mb={"40px"}
        spaceY={0}
        width={"full"}
      >
        <VStack width={"full"}>
          <EmptyItem>Your cart is empty!</EmptyItem>
        </VStack>
      </Flex>
    );

  if (isLoading) {
    return (
      <VStack height={"50vh"} justify={"center"}>
        <LoadingItem>Loading cart...</LoadingItem>
      </VStack>
    );
  }

  return (
    <SectionWrapper bg="white">
      <Tabs.Root
        defaultValue="Shopping"
        value={activeTab}
        width={"full"}
        mt={"40px"}
        activationMode="manual"
      >
        <Tabs.List
          display={{ base: "flex", md: "flex" }}
          justifyContent={"space-between"}
        >
          <Tabs.Trigger
            width={"full"}
            fontSize={"18px"}
            value="Shopping"
            onClick={() => handleTabChange("Shopping")}
            cursor="auto"
          >
            {isMobile ? "Cart" : "Shopping Cart"}
          </Tabs.Trigger>
          <Tabs.Trigger
            width={"full"}
            fontSize={"18px"}
            value="Shipping"
            disabled={activeTab === "Shopping"}
            onClick={() => handleTabChange("Shipping")}
            _disabled={{
              cursor: "default",
            }}
            cursor="auto"
          >
            {isMobile ? "Checkout" : "Shipping & Checkout"}
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="Shopping" m={0}>
          {/* Shopping cart */}
          <ShoppingCart handleTabChange={handleTabChange} />
        </Tabs.Content>
        <Tabs.Content value="Shipping">
          {/* Shipping And Checkout */}
          <ShippingAndCheckout />
        </Tabs.Content>
      </Tabs.Root>
    </SectionWrapper>
  );
};

export default CartSection;
