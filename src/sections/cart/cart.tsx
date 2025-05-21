"use client";

import OrderConfirmation from "@/components/cart/orderConfirmation";
import ShippingAndCheckout from "@/components/cart/shippingAndCheckout";
import ShoppingCart from "@/components/cart/shoppingCart";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Tabs, useBreakpointValue } from "@chakra-ui/react";
import React, { useState } from "react";

const CartSection = () => {
  const [activeTab, setActiveTab] = useState<string | null>("Shopping");
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };
  const isMobile = useBreakpointValue({ base: true, md: false });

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
