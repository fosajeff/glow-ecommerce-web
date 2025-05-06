"use client";

import OrderConfirmation from "@/components/cart/orderConfirmation";
import ShippingAndCheckout from "@/components/cart/shippingAndCheckout";
import ShoppingCart from "@/components/cart/shoppingCart";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Tabs } from "@chakra-ui/react";
import React, { useState } from "react";

const CartSection = () => {
  const [activeTab, setActiveTab] = useState<string | null>("Shopping");
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };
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
          display={{ base: "none", md: "flex" }}
          justifyContent={"space-between"}
        >
          <Tabs.Trigger
            width={"full"}
            fontSize={"18px"}
            value="Shopping"
            disabled={activeTab !== "Shopping"}
            _disabled={{
              cursor: "default",
            }}
            cursor="default"
          >
            Shopping Cart
          </Tabs.Trigger>
          <Tabs.Trigger
            width={"full"}
            fontSize={"18px"}
            value="Shipping"
            disabled={activeTab !== "Shipping"}
            _disabled={{
              cursor: "default",
            }}
            cursor="default"
          >
            Shipping & Checkout
          </Tabs.Trigger>
          <Tabs.Trigger
            width={"full"}
            fontSize={"18px"}
            value="Order"
            disabled={activeTab !== "Order"}
            _disabled={{
              cursor: "default",
            }}
            cursor="default"
          >
            Order Confirmation
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="Shopping" m={0}>
          {/* Shopping cart */}
          <ShoppingCart handleTabChange={handleTabChange} />
        </Tabs.Content>
        <Tabs.Content value="Shipping">
          {/* Shipping And Checkout */}
          <ShippingAndCheckout handleTabChange={handleTabChange} />
        </Tabs.Content>
        <Tabs.Content value="Order">
          {/* Order Confirmation */}
          <OrderConfirmation />
        </Tabs.Content>
      </Tabs.Root>
    </SectionWrapper>
  );
};

export default CartSection;
