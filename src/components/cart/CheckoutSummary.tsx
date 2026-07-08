import React from "react";
import { Box, HStack, Text, Stack } from "@chakra-ui/react";
import { gramsToKg } from "@/utils/constants";
import { useCurrency } from "@/providers/CurrencyProvider";

interface CheckoutSummaryProps {
  subtotal: number; // in main currency units (Naira/USD)
  vat?: number; // in main currency units (Naira/USD)
  discountAmount?: number; // in main currency units (Naira/USD)
  deliveryFee?: number | null; // in main currency units (Naira/USD)
  deliveryFeeLabel?: string;
  total?: number; // in main currency units (Naira/USD)
  totalWeight?: number; // in grams
  selectedShippingMethod?: any;
}

const CheckoutSummary: React.FC<CheckoutSummaryProps> = ({
  subtotal,
  vat,
  totalWeight,
  deliveryFee,
  deliveryFeeLabel = "Delivery fee",
  total,
  discountAmount,
  selectedShippingMethod,
}) => {
  const { formatPrice } = useCurrency();
  return (
    <Stack gap={0.5} separator={<Box height={"1px"} bg={"gray.50"} />}>
      <HStack justifyContent="space-between" mb={2}>
        <Text
          fontWeight={400}
          color="#575757"
          fontSize={{ base: "12px", sm: "14px" }}
        >
          Sub total
        </Text>
        <Text
          fontWeight={600}
          color="#1E1E1E"
          fontSize={{ base: "14px", sm: "16px" }}
        >
          {formatPrice(subtotal || 0)}
        </Text>
      </HStack>

      <HStack justifyContent="space-between" mb={2}>
        <Text
          fontWeight={400}
          color="#575757"
          fontSize={{ base: "12px", sm: "14px" }}
        >
          Total weight
        </Text>
        <Text
          fontWeight={700}
          color="#97a97c"
          fontSize={{ base: "14px", sm: "16px" }}
        >
          {gramsToKg(totalWeight ?? 0)?.toLocaleString() || 0} kg
        </Text>
      </HStack>

      {discountAmount && discountAmount > 0 && (
        <HStack justifyContent="space-between" mb={2}>
          <Text
            fontWeight={400}
            color="#575757"
            fontSize={{ base: "12px", sm: "14px" }}
          >
            Discount
          </Text>
          <Box
            px={2}
            py={0.5}
            bg="green.100"
            color="green.700"
            borderRadius="md"
            fontWeight={600}
            fontSize={{ base: "12px", sm: "14px" }}
          >
            You saved {formatPrice(discountAmount)}
          </Box>
        </HStack>
      )}

      {vat !== undefined && (
        <HStack justifyContent="space-between" mb={2}>
          <Text
            fontWeight={400}
            color="#575757"
            fontSize={{ base: "12px", sm: "14px" }}
          >
            VAT
          </Text>
          <Text
            fontWeight={600}
            color="#1E1E1E"
            fontSize={{ base: "14px", sm: "16px" }}
          >
            {formatPrice(vat || 0)}
          </Text>
        </HStack>
      )}

      <HStack justifyContent="space-between" mb={2}>
        {selectedShippingMethod ? (
          <Text
            fontWeight={400}
            color="#575757"
            fontSize={{ base: "12px", sm: "14px" }}
          >
            {deliveryFeeLabel}
          </Text>
        ) : (
          <Text
            fontWeight={500}
            color="#d42d2d"
            fontSize={{ base: "12px", sm: "14px" }}
          >
            Delivery fees not added yet
          </Text>
        )}
        {selectedShippingMethod && (
          <Text
            fontWeight={600}
            color="#1E1E1E"
            fontSize={{ base: "14px", sm: "16px" }}
          >
            {formatPrice(deliveryFee || 0)}
          </Text>
        )}
      </HStack>

      {selectedShippingMethod && (
        <HStack justifyContent="space-between" mb={2}>
          <Text
            fontWeight={600}
            color="#575757"
            fontSize={{ base: "14px", sm: "16px" }}
          >
            Total
          </Text>
          <Text
            fontWeight={600}
            color="#1E1E1E"
            fontSize={{ base: "16px", sm: "18px" }}
          >
            {formatPrice(total || 0)}
          </Text>
        </HStack>
      )}
    </Stack>
  );
};

export default CheckoutSummary;
