import ProductCard from "@/components/shared/productCard";
import React from "react";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Button,
  Flex,
  Separator,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { getBestSellerProductsFn } from "@/features/product/productApi";
import { IProduct } from "@/utils/types";

const BestSellingProducts = async () => {
  let productList: IProduct[] = [];

  try {
    const products = await getBestSellerProductsFn();
    productList = products?.data?.data || [];
  } catch (error) {
    console.error("❌ Failed to fetch best selling products:", error);
  }
  return (
    <>
      <SectionWrapper showIcons>
        <Stack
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
              Best Selling
            </Text>
            <Text
              as={"p"}
              fontWeight={"400"}
              fontSize={{ base: "12px", sm: "14px", md: "14px" }}
              lineHeight={{ base: "16px", sm: "18px", md: "24px" }}
              textAlign={"center"}
              letterSpacing={"1px"}
              color={"#282828"}
            >
              Your skin deserves the best care at a price that won't break the
              bank.
            </Text>
          </VStack>

          <Box
            display={"grid"}
            gridTemplateColumns={{
              base: "repeat(2,1fr)",
              sm: "repeat(2,1fr)",
              md: "repeat(4,1fr)",
            }}
            width={"full"}
            justifyItems={"center"}
            alignContent={"center"}
            columnGap={2}
            rowGap={4}
          >
            {productList?.reverse()?.map((product: IProduct) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Box>

          <VStack>
            <Button
              borderRadius={"full"}
              border={"1px solid #1E1E1E80"}
              variant={"solid"}
              bg={"white"}
              color={"#1E1E1E"}
            >
              See all products
            </Button>
          </VStack>
        </Stack>
      </SectionWrapper>
      <Separator size={"md"} />
    </>
  );
};

export default BestSellingProducts;
