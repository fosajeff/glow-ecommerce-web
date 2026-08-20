export const dynamic = "force-dynamic";

import ProductCard from "@/components/shared/productCard";
import React from "react";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Separator, Stack, Text, VStack } from "@chakra-ui/react";
import { getBestSellerProductsFn } from "@/features/product/productApi";
import { IProduct, StockItem } from "@/utils/types";
import Link from "next/link";
import ProgressLink from "@/components/shared/progressLink";

const BestSellingProducts = async () => {
  let productList: Partial<IProduct>[] = [];

  try {
    const productStats = await getBestSellerProductsFn();
    const transformedProducts = Array.from(
      new Map(
        [
          ...(productStats?.data?.highestQuantity as StockItem[]),
          ...(productStats?.data?.highestRevenue as StockItem[]),
        ].map((item) => [item.stock_id, item])
      ).values()
    ).map(({ stock_id: id, status, available_quantity, ...rest }) => ({
      ...rest,
      id: id as string,
      status: status || "AVAILABLE",
      quantity: available_quantity ?? 0,
    }));

    productList = transformedProducts;
  } catch (error) {
    console.error("❌ Failed to fetch best selling products:", error);
  }

  if (!productList || productList?.length < 1) {
    return null;
  }

  function isCompleteProduct(product: Partial<IProduct>): product is IProduct {
    return (
      typeof product.id === "string" &&
      typeof product.name === "string" &&
      Array.isArray(product.images) &&
      typeof product.currency === "string" &&
      typeof product.price === "number"
    );
  }

  return (
    <>
      <SectionWrapper showIcons>
        <Stack
          as={"section"}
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
            {productList?.map(
              (product: Partial<IProduct>) =>
                isCompleteProduct(product) && (
                  <ProductCard key={product.id} product={product} />
                )
            )}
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
      {/* <Separator size={"md"} /> */}
    </>
  );
};

export default BestSellingProducts;
