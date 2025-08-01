export const dynamic = "force-dynamic";

import ProductCard from "@/components/shared/productCard";
import React from "react";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Separator, Stack, Text, VStack } from "@chakra-ui/react";
import { getBestSellerProductsFn } from "@/features/product/productApi";
import { IProduct } from "@/utils/types";
import Link from "next/link";
import ProgressLink from "@/components/shared/progressLink";

const NewArrivalProducts = async () => {
  // let productList: IProduct[] = [];

  // try {
  //   const products = await getBestSellerProductsFn();
  //   productList = products?.data?.data || [];
  // } catch (error) {
  //   console.error("❌ Failed to fetch new arrival products:", error);
  // }

  // if (!productList || productList?.length < 1) {
  //   return null;
  // }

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
              New Arrival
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
              Discover our latest must-haves — freshly curated for glowing,
              nourished skin.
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
            {/* {productList?.reverse()?.map((product: IProduct) => (
              <ProductCard key={product.id} product={product} />
            ))} */}
          </Box>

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
                See all products
              </Text>
            </ProgressLink>
          </VStack>
        </Stack>
      </SectionWrapper>
      <Separator size={"md"} />
    </>
  );
};

export default NewArrivalProducts;
