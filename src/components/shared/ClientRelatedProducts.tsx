"use client";

import { Box, SimpleGrid, Text, Spinner } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "./productCard";
import { getFeaturedProductsFn } from "@/features/product/productApi";
import { IProduct } from "@/utils/types";

export function ClientRelatedProducts() {
  const {
    data: response,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["featured-products"],
    queryFn: getFeaturedProductsFn,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const products: any = response?.data?.data || response?.data || [];

  if (isLoading) {
    return (
      <Box textAlign="center" py={8}>
        <Spinner size="lg" color="primary" />
        <Text mt={4} color="gray.600">
          Loading related products...
        </Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Box textAlign="center" py={4}>
        <Text color="red.500" fontSize="sm">
          Failed to load related products
        </Text>
      </Box>
    );
  }

  if (!products || !Array.isArray(products) || products.length === 0) {
    return null;
  }

  return (
    <Box>
      <Text
        fontSize={{ base: "18px", sm: "20px" }}
        fontWeight={600}
        color="gray.800"
        mb={6}
        textAlign="center"
      >
        More products for you
      </Text>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={4}>
        {Array.isArray(products) &&
          products
            .slice(0, 8)
            .map((product: IProduct) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </SimpleGrid>
    </Box>
  );
}
