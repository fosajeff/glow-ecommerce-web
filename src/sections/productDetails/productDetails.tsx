"use client";

import ReviewCard from "@/components/products/reviewCard";
import StockStatus from "@/components/products/stockStatus";
import PriceDisplay from "@/components/shared/PriceDisplay";
import Rating from "@/components/shared/rating";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { toaster } from "@/components/ui/toaster";
import { useAuth } from "@/features/auth/useAuth";
import { addToCartFn } from "@/features/cart/cartApi";
import { useCart } from "@/features/cart/useCart";
import useActiveDiscount from "@/features/discount/useActiveDiscount";
import { getStockReviewsFn } from "@/features/reviews/reviewApi";
import { IProduct } from "@/utils/types";
import {
  Box,
  Button,
  Flex,
  HStack,
  IconButton,
  Image,
  NumberInput,
  Separator,
  Stack,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import moment from "moment";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FiMinus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";

interface Props {
  product: IProduct | null;
}

const renderHTMLString = (htmlString: string) => {
  return { __html: htmlString };
};

const ProductDetails = ({ product }: Props) => {
  const [mainImage, setMainImage] = useState(product?.images?.[0]);
  const router = useRouter();
  const queryClient = useQueryClient();

  const productId = product?.id!;

  const { getItemQuantity, isAdding, updateQuantityToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [localQuantity, setLocalQuantity] = useState<number>(
    getItemQuantity(productId) || 1
  );

  const handleIncrement = () => {
    setLocalQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setLocalQuantity((prev) => Math.max(1, prev - 1));
  };

  const activeDiscountContext = useActiveDiscount();

  const handleAddToCart = () => {
    if (!product?.quantity) {
      toaster.create({
        title: "Product unavailable",
        description: "This product is currently out of stock",
        type: "warning",
      });
      return;
    }

    if (localQuantity > product?.quantity) {
      toaster.create({
        title: "Insufficient stock",
        description: `Only ${product?.quantity} items available`,
        type: "warning",
      });
      return;
    }

    updateQuantityToCart(
      { stockId: product?.id!, quantity: localQuantity },
      product
    );
  };

  // Add to cart and naviage to cart
  const buyNowMutation = useMutation({
    mutationFn: addToCartFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      router.push("/cart");
    },
  });

  const handleBuyNow = async () => {
    if (!product?.quantity) {
      toaster.create({
        title: "Product unavailable",
        description: "This product is currently out of stock",
        type: "warning",
      });
      return;
    }

    if (localQuantity > product?.quantity) {
      toaster.create({
        title: "Insufficient stock",
        description: `Only ${product?.quantity} items available`,
        type: "warning",
      });
      return;
    }
    if (isAuthenticated) {
      buyNowMutation.mutate({ stockId: product?.id!, quantity: localQuantity });
    } else {
      updateQuantityToCart(
        { stockId: product?.id!, quantity: localQuantity },
        product
      );
      router.push("/cart");
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    const clampedQuantity = Math.max(1, newQuantity);
    const delta = clampedQuantity - localQuantity;

    if (delta !== 0) {
      setLocalQuantity(clampedQuantity);
    }
  };

  const { data: reviewData } = useQuery({
    queryKey: ["review", product?.id],
    queryFn: () => getStockReviewsFn({ stockId: product?.id as string }),
  });

  // Calculate count for each star rating
  const ratingCounts = {
    5:
      reviewData?.data?.data?.filter((review) => review.rating === 5).length ||
      0,
    4:
      reviewData?.data?.data?.filter((review) => review.rating === 4).length ||
      0,
    3:
      reviewData?.data?.data?.filter((review) => review.rating === 3).length ||
      0,
    2:
      reviewData?.data?.data?.filter((review) => review.rating === 2).length ||
      0,
    1:
      reviewData?.data?.data?.filter((review) => review.rating === 1).length ||
      0,
  } as const;

  const reviewTotal = reviewData?.data?.pagination?.total
    ? typeof reviewData.data.pagination.total === "string"
      ? parseInt(reviewData.data.pagination.total, 10)
      : reviewData.data.pagination.total
    : 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product?.name,
    image: product?.images,
    description: product?.description,
    brand: {
      "@type": "Brand",
      name: "Jenny's Glow",
    },
    offers: {
      "@type": "Offer",
      url: typeof window !== "undefined" ? window.location.href : "",
      priceCurrency: "NGN",
      price: product?.price,
      availability:
        product?.status === "OUT_OF_STOCK" || product?.quantity === 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: product?.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: reviewTotal,
        }
      : undefined,
  };

  return (
    <SectionWrapper bg={"white"}>
      <Stack mb={14}>
        <Flex
          direction={{ base: "column", md: "row" }}
          gap={{ base: 8, sm: 8, md: 8 }}
          width={"full"}
          py={8}
        >
          <Stack width={"full"} flex={{ base: 1, md: 1.4 }} spaceY={4}>
            <Flex
              gap={3}
              height={"100%"}
              maxWidth={{ base: "full", lg: "600px" }}
              justify={{ base: "center", md: "stretch" }}
            >
              <Stack width={"full"}>
                <Image
                  src={mainImage}
                  width={{ base: "full", md: "full", xl: "full" }}
                  height={{ base: "287px", sm: "415px" }}
                  objectFit={"cover"}
                  borderRadius={{ base: "xl", sm: "xl", md: "2xl" }}
                />
              </Stack>
              <Stack gap={{ base: 2, sm: 4 }}>
                {product?.images?.map((src: string, idx: number) => (
                  <Image
                    key={idx}
                    src={src}
                    width={{ base: "80px", sm: "120px" }}
                    height={{ base: "65px", sm: "90px" }}
                    objectFit={"cover"}
                    borderRadius={{ base: "xl", sm: "xl", md: "2xl" }}
                    cursor="pointer"
                    border={
                      mainImage === src ? "2px solid #97a97c" : "1px solid gray"
                    }
                    transition="all 0.2s ease"
                    transform={mainImage === src ? "scale(1.02)" : "scale(1)"}
                    boxShadow={mainImage === src ? "lg" : "none"}
                    onClick={() => setMainImage(src)}
                  />
                ))}
              </Stack>
            </Flex>
          </Stack>

          {/* PRODUCT DETAILS */}
          <Stack width={"full"} flex={1} spaceY={2}>
            <Stack>
              <Text
                fontWeight={400}
                color={"#686868"}
                textTransform={"uppercase"}
                fontSize={"14px"}
              >
                {product?.category?.name}
              </Text>
              <Text
                fontWeight={500}
                color={"#1E1E1E"}
                textTransform={"uppercase"}
                fontSize={{ base: "16px", md: "20px" }}
              >
                {product?.name}
              </Text>
              {reviewTotal > 0 && product?.rating && product.rating > 0 && (
                <HStack gap={4}>
                  <Rating defaultValue={product?.rating} readOnly size="lg" />
                  <Text fontWeight={500} fontSize={"14px"} color={"#575757"}>
                    {reviewTotal} Reviews
                  </Text>
                </HStack>
              )}
            </Stack>
            <Separator color="#000" />
            <Box as="section" aria-labelledby="product-description-heading">
              <Text
                as="h2"
                id="product-description-heading"
                fontWeight={400}
                color={"#1E1E1E"}
                textTransform={"uppercase"}
                fontSize={"14px"}
                mb={2}
              >
                Description
              </Text>
              <Box
                dangerouslySetInnerHTML={renderHTMLString(
                  product?.description as string
                )}
                itemProp="description"
              />
            </Box>
            <Separator color="#000" />
            <PriceDisplay
              price={product?.price ?? 0}
              activeDiscount={activeDiscountContext?.activeDiscount}
              discountPrice={activeDiscountContext?.getDiscountProductPrice(
                product?.price ?? 0
              )}
            />
            <HStack gap={1}>
              <IconButton
                onClick={handleDecrement}
                border={"0.5px solid #575757"}
                variant={"outline"}
                borderRadius={"full"}
                size={"xs"}
              >
                <FiMinus />
              </IconButton>
              <NumberInput.Root
                maxW={"40px"}
                p={0}
                min={1}
                value={localQuantity?.toString()}
                onValueChange={(e) =>
                  handleQuantityChange(parseInt(e.value) || 0)
                }
              >
                <NumberInput.Input
                  p={0}
                  textAlign={"center"}
                  fontWeight={500}
                  color={"#0D0A0B"}
                  fontSize={{ base: "14px", sm: "16px" }}
                  focusRing={"none"}
                  border={"none"}
                />
              </NumberInput.Root>

              <IconButton
                onClick={handleIncrement}
                border={"0.5px solid #575757"}
                variant={"outline"}
                borderRadius={"full"}
                size={"xs"}
              >
                <GoPlus />
              </IconButton>

              <StockStatus
                status={
                  product?.status === "OUT_OF_STOCK" || product?.quantity === 0
                    ? "OUT_OF_STOCK"
                    : product?.status!
                }
                ml={4}
              />
            </HStack>
            <Flex gap={4} justify={{ base: "space-between", sm: "flex-start" }}>
              <Button
                px={{ base: 12, sm: 16 }}
                py={2}
                borderRadius={"full"}
                variant={"outline"}
                loading={isAdding}
                loadingText="Adding..."
                onClick={handleAddToCart}
                disabled={
                  product?.status === "OUT_OF_STOCK" || product?.quantity === 0
                }
              >
                Add to cart
              </Button>
              <Button
                px={{ base: 12, sm: 16 }}
                py={2}
                borderRadius={"full"}
                bg={"primary"}
                disabled={
                  product?.status === "OUT_OF_STOCK" || product?.quantity === 0
                }
                onClick={handleBuyNow}
              >
                Buy now
              </Button>
            </Flex>
          </Stack>
        </Flex>

        <Flex width={"full"}>
          <Stack width={"full"} flex={1.4} spaceY={4}>
            <Tabs.Root defaultValue="additional">
              <Tabs.List>
                <Tabs.Trigger value="additional">
                  Additional Informations
                </Tabs.Trigger>
                {reviewTotal > 0 && (
                  <Tabs.Trigger value="reviews">
                    Reviews({reviewTotal})
                  </Tabs.Trigger>
                )}
              </Tabs.List>
              <Tabs.Content value="additional">
                {/* ADDITIONAL INFO */}
                <div
                  dangerouslySetInnerHTML={renderHTMLString(
                    (product?.note as string) ||
                      "No additional infomation for this product."
                  )}
                />
                {/* <Stack separator={<Separator />}>
                  <Stack>
                    <Text
                      fontWeight={500}
                      color={"#1E1E1E"}
                      textTransform={"uppercase"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Ingredients
                    </Text>
                    <List.Root ml={3}>
                      <List.Item
                        // _marker={{ fontSize: "24px" }}
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Distilled water
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Lavender hydrosol
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Glycerin
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        D-Panthenol
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Willow back extract{" "}
                      </List.Item>
                    </List.Root>
                  </Stack>
                  <Stack>
                    <Text
                      fontWeight={500}
                      color={"#1E1E1E"}
                      textTransform={"uppercase"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Benefits
                    </Text>
                    <List.Root ml={3}>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Provides a natural, gentle alternative to chemical
                        exfoliation.
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Exfoliates and dissolves dead skin cells, unclogs the
                        pores, prevents breakouts, promoting a smoother
                        complexion.
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Helps reduce inflammation and redness
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Clears acne and skin blemishes
                      </List.Item>
                    </List.Root>
                  </Stack>
                  <Stack>
                    <Text
                      fontWeight={500}
                      color={"#1E1E1E"}
                      textTransform={"uppercase"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Direction of usage
                    </Text>
                    <List.Root ml={3}>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Use 2-3 times a week
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Apply on a well cleansed face
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Leave for 10-15 minutes
                      </List.Item>
                      <List.Item
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Wash off
                      </List.Item>
                    </List.Root>
                  </Stack>
                </Stack> */}
              </Tabs.Content>
              <Tabs.Content value="reviews">
                {/* VIEW PRODUCT REVIEWS */}
                <Stack
                  spaceY={4}
                  as="section"
                  aria-labelledby="reviews-heading"
                >
                  {reviewTotal > 0 && product?.rating && product.rating > 0 && (
                    <HStack gap={{ base: 4, md: 6 }} align={"stretch"}>
                      <Stack
                        bg={"#F4F4F4"}
                        borderRadius={{ base: "xl", md: "3xl" }}
                        py={4}
                        px={{ base: 4, md: 6 }}
                        spaceY={{ base: 0, sm: 2 }}
                        maxWidth={{ base: "full", md: "200px" }}
                      >
                        <Stack gap={0} spaceY={0}>
                          <Text
                            fontWeight={700}
                            fontSize={{ base: "28px", md: "60px" }}
                            color={"#313131"}
                            lineHeight={{ base: "32px", md: "65px" }}
                          >
                            {product?.rating}
                          </Text>
                          <Rating
                            defaultValue={product?.rating}
                            allowHalf
                            readOnly
                            size={{ base: "md", md: "lg" }}
                          />
                        </Stack>
                        <Text
                          fontWeight={400}
                          fontSize={{ base: "10px", md: "14px" }}
                          color={"#313131"}
                        >
                          Based on {reviewTotal} reviews
                        </Text>
                      </Stack>

                      {/* <Stack
                      width="full"
                      height={""}
                      maxWidth={"470px"}
                      bg={"#F4F4F4"}
                      borderRadius={{ base: "xl", md: "3xl" }}
                      py={{ base: 4, md: 6 }}
                      px={{ base: 4, md: 6 }}
                      spaceY={2}
                      gap={0}
                    >
                      <HStack gap={{ base: 2, md: 6 }}>
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          5 star
                        </Text>
                        <Box
                          flex={1}
                          width={"full"}
                          maxWidth={"300px"}
                          height={"6px"}
                          borderRadius={"8px"}
                          bg={"gold"}
                        />
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          120
                        </Text>
                      </HStack>
                      <HStack gap={{ base: 2, md: 6 }}>
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          4 star
                        </Text>
                        <Box
                          flex={1}
                          width={"full"}
                          maxWidth={"300px"}
                          height={"6px"}
                          borderRadius={"8px"}
                          bg={"gold"}
                        />
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          45
                        </Text>
                      </HStack>
                      <HStack gap={{ base: 2, md: 6 }}>
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          3 star
                        </Text>
                        <Box
                          flex={1}
                          width={"full"}
                          maxWidth={"300px"}
                          height={"6px"}
                          borderRadius={"8px"}
                          bg={"gold"}
                        />
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          30
                        </Text>
                      </HStack>
                      <HStack gap={{ base: 2, md: 6 }}>
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          2 star
                        </Text>
                        <Box
                          flex={1}
                          width={"full"}
                          maxWidth={"300px"}
                          height={"6px"}
                          borderRadius={"8px"}
                          bg={"gold"}
                        />
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          9
                        </Text>
                      </HStack>
                      <HStack gap={{ base: 2, md: 6 }}>
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          1 star
                        </Text>
                        <Box
                          flex={1}
                          width={"full"}
                          maxWidth={"300px"}
                          height={"6px"}
                          borderRadius={"8px"}
                          bg={"gold"}
                        />
                        <Text
                          flex="none"
                          fontSize={{ base: "12px", md: "14px" }}
                        >
                          0
                        </Text>
                      </HStack>
                    </Stack> */}
                      <Stack
                        width="full"
                        height={""}
                        maxWidth={"470px"}
                        bg={"#F4F4F4"}
                        borderRadius={{ base: "xl", md: "3xl" }}
                        py={{ base: 4, md: 6 }}
                        px={{ base: 4, md: 6 }}
                        spaceY={2}
                        gap={0}
                      >
                        {[5, 4, 3, 2, 1].map((star) => (
                          <HStack key={star} gap={{ base: 2, md: 6 }}>
                            <Text
                              flex="none"
                              fontSize={{ base: "12px", md: "14px" }}
                            >
                              {star} star
                            </Text>
                            <Box
                              flex={1}
                              width={"full"}
                              maxWidth={"300px"}
                              height={"6px"}
                              borderRadius={"8px"}
                              bg={"#E5E5E5"} // Base color
                              position="relative"
                            >
                              <Box
                                position="absolute"
                                left={0}
                                top={0}
                                width={`${
                                  (ratingCounts[
                                    star as keyof typeof ratingCounts
                                  ] /
                                    reviewTotal) *
                                  100
                                }%`}
                                height={"6px"}
                                borderRadius={"8px"}
                                bg={"gold"} // Progress color
                              />
                            </Box>
                            <Text
                              flex="none"
                              fontSize={{ base: "12px", md: "14px" }}
                            >
                              {ratingCounts[star as keyof typeof ratingCounts]}
                            </Text>
                          </HStack>
                        ))}
                      </Stack>
                    </HStack>
                  )}

                  {reviewData?.data?.data?.map((review) => {
                    const customer =
                      review?.customer?.firstName +
                      " " +
                      review?.customer?.lastName;
                    return (
                      <ReviewCard
                        key={review.id}
                        reviewer={customer}
                        rating={review?.rating}
                        comment={review?.message}
                        date={moment(review?.createdAt).format("MMM, do YYYY")}
                        reviewImages={review?.images as unknown as string[]}
                      />
                    );
                  })}
                </Stack>
              </Tabs.Content>
            </Tabs.Root>
          </Stack>
          <Stack
            display={{ base: "none", md: "flex" }}
            width={"full"}
            flex={1}
            spaceY={4}
          ></Stack>
        </Flex>
      </Stack>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </SectionWrapper>
  );
};

export default ProductDetails;

{
  /* <RatingGroup.Root>
<RatingGroup.HiddenInput />
<RatingGroup.Control>
  {Array.from({ length: 5 }).map((_, index) => (
    <RatingGroup.Item key={index} index={index + 1}>
      <RatingGroup.ItemIndicator />
    </RatingGroup.Item>
  ))}
</RatingGroup.Control>
</RatingGroup.Root> */
}
