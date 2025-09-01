import { IDiscount } from "@/utils/types";
import React from "react";
import { Box, Text } from "@chakra-ui/react";

interface PriceDisplayProps {
  price: number; // discounted price from backend
  originalPrice?: number; // original price from backend
  currency?: string;
  activeDiscount?: IDiscount | null;
  discountPrice?: number | null;
}

const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  currency = "₦",
  activeDiscount,
  discountPrice,
}) => {
  return (
    <Box display="flex" alignItems="center">
      {activeDiscount ? (
        <>
          <Text
            fontWeight="bold"
            fontSize={activeDiscount ? "xl" : "md"}
            color="green.700"
          >
            {currency}
            {discountPrice?.toLocaleString()}
          </Text>
          <Box display="flex" alignItems="center" ml={2}>
            <Text color="gray.500" textDecor="line-through">
              {currency}
              {price?.toLocaleString()}
            </Text>
            {activeDiscount?.percentage ? (
              <Box
                ml={2}
                px={2}
                py={0.5}
                bg="red.400"
                color="white"
                borderRadius="md"
                fontSize="xs"
                fontWeight="bold"
                display="inline-block"
              >
                -{activeDiscount.percentage}%
              </Box>
            ) : null}
          </Box>
        </>
      ) : (
        <Text fontWeight="500" fontSize="lg" color="black">
          {currency}
          {price?.toLocaleString()}
        </Text>
      )}
    </Box>
  );
};

export default PriceDisplay;
