"use client";

import ShippingAndCheckout from "@/components/cart/shippingAndCheckout";
import ShoppingCart from "@/components/cart/shoppingCart";
import EmptyItem from "@/components/shared/emptyItem";
import LoadingItem from "@/components/shared/loadingItem";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { useCart } from "@/features/cart/useCart";
import { useGuestPaymentCheck } from "@/features/cart/useGuestPaymentCheck";
import { Flex, Tabs, useBreakpointValue, VStack } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";

interface Props {
  tab: string;
}

const CartSection = ({ tab }: Props) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(
    tab === "shipping" ? "Shipping" : "Shopping"
  );
  const isMobile = useBreakpointValue({ base: true, md: false });
  const { totalItems, isLoading } = useCart();
  useGuestPaymentCheck();

  // Memoized tab change handler
  const handleTabChange = useCallback(
    (tab: string) => {
      const newTab = tab.toLowerCase();
      setActiveTab(tab);
      router.replace(`/cart?tab=${newTab}`, { scroll: false });
    },
    [router]
  );

  // Sync with URL changes
  useEffect(() => {
    if (tab === "shipping" && activeTab !== "Shipping") {
      setActiveTab("Shipping");
    } else if (tab !== "shipping" && activeTab !== "Shopping") {
      setActiveTab("Shopping");
    }
  }, [tab]);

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
        value={activeTab}
        width={"full"}
        mt={"40px"}
        activationMode="manual"
        aria-label="Cart navigation"
      >
        <Tabs.List
          display={{ base: "flex", md: "flex" }}
          justifyContent={"space-between"}
          role="tablist"
          aria-orientation="horizontal"
        >
          <Tabs.Trigger
            width={"full"}
            fontSize={"18px"}
            value="Shopping"
            onClick={() => handleTabChange("Shopping")}
            cursor="auto"
            role="tab"
            aria-selected={activeTab === "Shopping"}
            aria-controls="shopping-tabpanel"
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
            role="tab"
            aria-selected={activeTab === "Shipping"}
            aria-controls="shipping-tabpanel"
          >
            {isMobile ? "Checkout" : "Shipping & Checkout"}
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content
          value="Shopping"
          m={0}
          role="tabpanel"
          id="shopping-tabpanel"
          aria-labelledby="shopping-tab"
        >
          <ShoppingCart handleTabChange={handleTabChange} />
        </Tabs.Content>
        <Tabs.Content
          value="Shipping"
          role="tabpanel"
          id="shipping-tabpanel"
          aria-labelledby="shipping-tab"
        >
          <ShippingAndCheckout />
        </Tabs.Content>
      </Tabs.Root>
    </SectionWrapper>
  );
};

export default CartSection;
