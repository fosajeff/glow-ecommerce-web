"use client";

import OrderConfirmation from "@/components/cart/orderConfirmation";
import ShippingAndCheckout from "@/components/cart/shippingAndCheckout";
import ShoppingCart from "@/components/cart/shoppingCart";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { getAddressesFn } from "@/features/addresses/addressesApi";
import { ICustomerAddress } from "@/utils/types";
import { Tabs } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

const CartSection = () => {
  const [activeTab, setActiveTab] = useState<string | null>("Shopping");
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const { data: addressesData, isLoading } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddressesFn,
  });

  const defaultAddress = addressesData?.data?.data?.[0];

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
            onClick={() => handleTabChange("Shopping")}
            cursor="auto"
          >
            Shopping Cart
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
            Shipping & Checkout
          </Tabs.Trigger>
          {/* <Tabs.Trigger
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
          </Tabs.Trigger> */}
        </Tabs.List>
        <Tabs.Content value="Shopping" m={0}>
          {/* Shopping cart */}
          <ShoppingCart handleTabChange={handleTabChange} />
        </Tabs.Content>
        <Tabs.Content value="Shipping">
          {/* Shipping And Checkout */}
          <ShippingAndCheckout
            handleTabChange={handleTabChange}
            defaultAddress={defaultAddress as ICustomerAddress}
            isAddressLoading={isLoading}
          />
        </Tabs.Content>
        {/* <Tabs.Content value="Order"> */}
        {/* Order Confirmation */}
        {/* <OrderConfirmation />
        </Tabs.Content> */}
      </Tabs.Root>
    </SectionWrapper>
  );
};

export default CartSection;
