"use client";

import React from "react";
import { Button, HStack, Text, Box } from "@chakra-ui/react";
import { useCurrency } from "../providers/CurrencyProvider";

const CurrencySwitcher: React.FC = () => {
  const { baseCurrency } = useCurrency();

  const handleCurrencyChange = (currency: "NGN" | "USD") => {
    // Update localStorage
    localStorage.setItem("JG_BASE_CURRENCY", currency);

    // Reload the website to apply changes
    window.location.reload();
  };

  // Get the toggle text based on current selection
  const getToggleText = () => {
    return baseCurrency === "NGN"
      ? "Shop outside Nigeria"
      : "Shop from Nigeria";
  };

  const getButtonText = () => {
    return baseCurrency === "NGN"
      ? "Shop Internationally"
      : "Shop from Nigeria";
  };

  const getTargetCurrency = () => {
    return baseCurrency === "NGN" ? "USD" : "NGN";
  };

  const getTargetSymbol = () => {
    return baseCurrency === "NGN" ? "$" : "₦";
  };

  return (
    <Box position="relative">
      <Button
        onClick={() => handleCurrencyChange(getTargetCurrency())}
        variant="outline"
        size="sm"
        px={3}
        py={2}
        borderColor="gray.200"
        bg="white"
        _hover={{
          borderColor: "primary",
          bg: "secondary",
        }}
        _focus={{
          boxShadow: "0 0 0 1px var(--chakra-colors-primary)",
          borderColor: "primary",
        }}
        transition="all 0.2s"
      >
        <HStack gap={2}>
          <Text fontWeight="medium" fontSize="sm">
            {getButtonText()}
          </Text>
          <Text fontSize="xs" color="gray.500">
            ({getTargetSymbol()} {getTargetCurrency()})
          </Text>
        </HStack>
      </Button>
    </Box>
  );
};

export default CurrencySwitcher;
