import React from "react";
import { Button, Flex, Stack, Text, VStack } from "@chakra-ui/react";
import CategoryCard from "@/components/home/categoryCard";

const ProductCategories = () => {
  return (
    <Stack
      bg={"white"}
      width={"full"}
      py={{ base: 8, sm: 8, md: 12 }}
      spaceY={{ base: 6, sm: 6, md: 12 }}
    >
      <VStack spaceY={2}>
        <Text
          as={"h2"}
          fontWeight={"400"}
          fontSize={{ base: "20px", sm: "20px", md: "36px" }}
          lineHeight={{ base: "18px", sm: "18px", md: "28px" }}
          color={"#1E1E1E"}
          fontFamily={"var(--font-dm-serif-display)"}
        >
          Product Categories
        </Text>
        <Text
          as={"p"}
          fontWeight={"400"}
          fontSize={{ base: "12px", sm: "12px", md: "14px" }}
          lineHeight={{ base: "16px", sm: "16px", md: "24px" }}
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
        <CategoryCard categoryName="Oils & Serums" onClick={() => {}} />
        <CategoryCard categoryName="Lotions" onClick={() => {}} />
        <CategoryCard categoryName="Baby Oil" onClick={() => {}} />
        <CategoryCard categoryName="Lipcare" onClick={() => {}} />
        <CategoryCard categoryName="Sunscreen" onClick={() => {}} />
        <CategoryCard categoryName="Body Wash" onClick={() => {}} />
        <CategoryCard categoryName="Body Wash" onClick={() => {}} />
        <CategoryCard categoryName="Body Wash" onClick={() => {}} />
        <CategoryCard categoryName="Body Wash" onClick={() => {}} />
      </Flex>

      <VStack>
        <Button
          borderRadius={"full"}
          border={"1px solid #1E1E1E80"}
          variant={"solid"}
          bg={"white"}
          color={"#1E1E1E"}
        >
          Visit shop
        </Button>
      </VStack>
    </Stack>
  );
};

export default ProductCategories;
