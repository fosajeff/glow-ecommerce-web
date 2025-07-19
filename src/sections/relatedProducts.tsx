import ProductCard from "@/components/shared/productCard";
import React from "react";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Stack, Text, VStack } from "@chakra-ui/react";
import { getFeaturedProductsFn } from "@/features/product/productApi";
import { IProduct } from "@/utils/types";
import Link from "next/link";
import ProgressLink from "@/components/shared/progressLink";

type Props = {
  title: string;
};

const RelatedProducts = async ({ title }: Props) => {
  let productList: IProduct[] = [];

  try {
    const products = await getFeaturedProductsFn();
    productList = products?.data?.data || [];
  } catch (error) {
    console.error("❌ Failed to fetch featured products:", error);
  }

  if (!productList || productList?.length < 1) {
    return null;
  }

  return (
    <SectionWrapper showIcons>
      <Stack
        width={"full"}
        py={{ base: 8, sm: 8, md: 12 }}
        gap={{ base: 6, sm: 6, md: 8 }}
      >
        <Text
          as={"h2"}
          fontWeight={"400"}
          fontSize={{ base: "20px", sm: "28px", md: "28px" }}
          lineHeight={{ base: "18px", sm: "24px", md: "28px" }}
          color={"#1E1E1E"}
          fontFamily={"var(--font-dm-serif-display)"}
        >
          {title}
        </Text>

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
          {productList.map((product: IProduct) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Box>

        <VStack>
          <ProgressLink href="/shop">
            <Text
              border={"none"}
              focusRing={"none"}
              bg={"white"}
              color={"primary"}
              fontWeight={500}
              textDecoration={"underline"}
            >
              See all products
            </Text>
          </ProgressLink>
        </VStack>
      </Stack>
    </SectionWrapper>
  );
};

export default RelatedProducts;
