export const dynamic = "force-dynamic";

import React from "react";
import { Flex, Stack, Text, VStack } from "@chakra-ui/react";
import CategoryCard from "@/components/home/categoryCard";
import { getProductCategoriesFn } from "@/features/product/productApi";
import { IProductCategory } from "@/utils/types";
import Link from "next/link";
import ProgressLink from "@/components/shared/progressLink";

const ProductCategories = async () => {
  let categoryList: IProductCategory[] = [];

  try {
    const categories = await getProductCategoriesFn();
    categoryList = categories?.data?.data || [];
  } catch (error) {
    console.error("❌ Failed to fetch product categories:", error);
  }

  return (
    <Stack
      as={"section"}
      bg={"white"}
      width={"full"}
      py={{ base: 8, sm: 8, md: 12 }}
      spaceY={{ base: 6, sm: 6, md: 12 }}
    >
      <VStack spaceY={2}>
        <Text
          as={"h2"}
          fontWeight={"400"}
          fontSize={{ base: "20px", sm: "30px", md: "36px" }}
          lineHeight={{ base: "18px", sm: "24px", md: "28px" }}
          color={"#1E1E1E"}
          fontFamily={"var(--font-dm-serif-display)"}
        >
          Product Categories
        </Text>
        <Text
          as={"p"}
          fontWeight={"400"}
          fontSize={{ base: "12px", sm: "14", md: "14px" }}
          lineHeight={{ base: "16px", sm: "18px", md: "24px" }}
          letterSpacing={"1px"}
          color={"#282828"}
        >
          We’ve simplified your options - shop by category
        </Text>
      </VStack>

      <Flex
        width="100%"
        gap={{ base: 4, sm: 4, md: 6 }}
        align="flex-start"
        overflowX="auto"
        px={{
          base: "20px",
          sm: "20px",
          md: "20px",
          lg: "95px",
          "2xl": "230px",
        }}
        css={{
          scrollBehavior: "smooth",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none", // For Firefox
          "&::-webkit-scrollbar": {
            display: "none", // For Chrome, Safari, and Opera
          },
          msOverflowStyle: "none", // For IE and Edge
        }}
      >
        {categoryList.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </Flex>

      <VStack>
        <ProgressLink href="/shop">
          <Text
            borderRadius={"full"}
            border={"1px solid #1E1E1E80"}
            px={4}
            py={2}
            focusRing={"none"}
            bg={"white"}
            color={"#1E1E1E"}
            textDecoration={"none"}
            fontWeight={500}
          >
            Visit shop
          </Text>
        </ProgressLink>
      </VStack>
    </Stack>
  );
};

export default ProductCategories;
