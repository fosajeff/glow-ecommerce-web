import { IDiscount } from "@/utils/types";
import React from "react";
import { Box, Text } from "@chakra-ui/react";
import { useCurrency } from "@/providers/CurrencyProvider";

interface PriceDisplayProps {
  price: number; // discounted price from backend (in main currency units)
  originalPrice?: number; // original price from backend (in main currency units)
  activeDiscount?: IDiscount | null;
  discountPrice?: number | null; // discount price (in main currency units)
}

const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  activeDiscount,
  discountPrice,
}) => {
  const { formatPrice } = useCurrency();
  return (
    <Box
      display="flex"
      alignItems="center"
      flexWrap={{ base: "wrap", sm: "nowrap" }}
      gap={{ base: 1, sm: 2 }}
    >
      {activeDiscount ? (
        <>
          <Text
            fontWeight="bold"
            fontSize={{ base: "sm", sm: "md", md: "lg" }}
            color="green.700"
            lineHeight="1.2"
          >
            {discountPrice ? formatPrice(discountPrice) : formatPrice(price)}
          </Text>
          <Box
            display="flex"
            alignItems="center"
            gap={{ base: 1, sm: 2 }}
            flexWrap={{ base: "wrap", sm: "nowrap" }}
          >
            <Text
              color="gray.500"
              textDecor="line-through"
              fontSize={{ base: "xs", sm: "sm" }}
              lineHeight="1.2"
            >
              {formatPrice(price)}
            </Text>
            {activeDiscount?.percentage ? (
              <Box
                px={{ base: 1, sm: 2 }}
                py={0.5}
                bg="red.400"
                color="white"
                borderRadius="md"
                fontSize={{ base: "2xs", sm: "xs" }}
                fontWeight="bold"
                display="inline-block"
                whiteSpace="nowrap"
                minW="fit-content"
              >
                -{activeDiscount.percentage}%
              </Box>
            ) : null}
          </Box>
        </>
      ) : (
        <Text
          fontWeight="500"
          fontSize={{ base: "sm", sm: "md", md: "lg" }}
          color="black"
          lineHeight="1.2"
        >
          {formatPrice(price)}
        </Text>
      )}
    </Box>
  );
};

export default PriceDisplay;
