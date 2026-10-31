"use client";

import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { IProduct } from "@/utils/types";
import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  IconButton,
  Image,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { HiHeart } from "react-icons/hi";
import { useDebouncedCallback } from "use-debounce";
import ProgressLink from "./progressLink";
import PriceDisplay from "./PriceDisplay";
import useActiveDiscount from "@/features/discount/useActiveDiscount";

interface Props {
  product: IProduct;
}

const ProductCard = ({ product }: Props) => {
  if (!product) return null;

  const { id, name, price, images, status, quantity } = product;

  const imageUrl =
    images?.length > 0
      ? images?.[0]
      : "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/fallback.png";
  const outOfStock = status === "OUT_OF_STOCK" || quantity === 0;
  const hasOldPrice = true;

  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(id);

  const {
    updateQuantityToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    isInCart,
    getItemQuantity,
    isAdding,
    isRemoving,
  } = useCart();
  const { isAuthenticated } = useAuth();

  const activeDiscountContext = useActiveDiscount();

  const inCart = isInCart(id);
  const [selectQty, setSelectQty] = useState(1);
  const [pendingDelta, setPendingDelta] = useState<number>(0);

  const debouncedSync = useDebouncedCallback(() => {
    if (pendingDelta !== 0) {
      if (pendingDelta > 0) {
        increaseQuantity({ stockId: id, quantity: pendingDelta }, product);
      } else {
        decreaseQuantity({ stockId: id, quantity: Math.abs(pendingDelta) });
      }
      setPendingDelta(0);
    }
  }, 1000);

  const syncCartQuantity = (delta: number) => {
    if (!isAuthenticated) {
      if (delta > 0) {
        increaseQuantity({ stockId: id, quantity: delta }, product);
      } else {
        decreaseQuantity({ stockId: id, quantity: Math.abs(delta) });
      }
      return;
    }
    setPendingDelta((prev) => prev + delta);
    debouncedSync();
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantityToCart({ stockId: id, quantity: selectQty }, product);
  };

  const handleSelectDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectQty((q) => Math.max(1, q - 1));
  };

  const handleSelectIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectQty((q) => (quantity ? Math.min(quantity, q + 1) : q + 1));
  };

  const handleCartDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const currentQty = getItemQuantity(id);
    if (currentQty <= 1) {
      removeFromCart({ stockId: id, quantity: currentQty });
      setSelectQty(1);
      return;
    }
    syncCartQuantity(-1);
  };

  const handleCartIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const currentQty = getItemQuantity(id);
    if (quantity && currentQty >= quantity) return;
    syncCartQuantity(1);
  };

  const handleToggleWishlist = (
    e: React.MouseEvent,
    id: string,
    inWishlist: boolean,
  ) => {
    e.preventDefault();
    toggleWishlist({ productId: id, inWishlist }, product);
  };

  return (
    <Flex
      as="article"
      role="listitem"
      itemScope
      itemType="https://schema.org/Product"
      maxHeight={{ base: "400px", sm: "500px" }}
      maxWidth={"300px"}
      width={"full"}
      borderRadius={"16px"}
      border={"1px solid #1E1E1E26"}
      direction={"column"}
      overflow={"hidden"}
      position={"relative"}
    >
      <Icon
        position={"absolute"}
        top={2}
        left={2}
        cursor={"pointer"}
        size="xl"
        onClick={(e) => handleToggleWishlist(e, id, inWishlist)}
      >
        {/* {inWishlist ? <IoIosHeart /> : <IoIosHeartEmpty />} */}

        <HiHeart color={inWishlist ? "#97a97c" : "#1e1e1e80"} />
      </Icon>
      <ProgressLink
        href={`/shop/${name}`}
        aria-label={`View details for ${name}`}
        // itemProp="url"
      >
        <Image
          width={"full"}
          height={{ base: "170px", sm: "200px", md: "240px" }}
          objectFit="cover"
          src={imageUrl}
          alt={name}
          onError={(e) => {
            const target = e.currentTarget;
            target.onerror = null;
            target.src =
              "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/fallback.png";
          }}
          itemProp="image"
          loading="lazy"
        />
      </ProgressLink>

      <Stack
        py={{ base: 2, sm: 4 }}
        px={{ base: 2, sm: 3 }}
        height={"full"}
        bg={"white"}
      >
        <ProgressLink
          href={`/shop/${name}`}
          aria-label={`View details for ${name}`}
        >
          <Stack spaceY={0}>
            <Text
              fontSize={{ base: "14px", sm: "14px" }}
              lineHeight={{ base: "18px", sm: "22px", md: "24px" }}
              textTransform={"uppercase"}
              letterSpacing={"0.5px"}
              fontWeight={500}
              color={"#575757"}
              itemProp="name"
            >
              {name}
            </Text>
            <Separator />
            <HStack
              align={"center"}
              justify={"space-between"}
              itemProp="offers"
              gap={{ base: 1, sm: 2 }}
              flexWrap={{ base: "wrap", sm: "nowrap" }}
            >
              <Box flex="1" minW="0">
                <PriceDisplay
                  price={price}
                  activeDiscount={activeDiscountContext?.activeDiscount}
                  discountPrice={activeDiscountContext?.getDiscountProductPrice(
                    price,
                  )}
                />
              </Box>

              {Number(product?.rating) > 0 && (
                <HStack gap={1} flexShrink={0}>
                  <Text
                    fontWeight="600"
                    fontSize={{ base: "10px", sm: "12px", md: "14px" }}
                    lineHeight={"normal"}
                    letterSpacing={"4%"}
                    color={"#57575780"}
                  >
                    {product?.rating}
                  </Text>

                  <Image
                    width={{ base: "10px", sm: "12px", md: "17px" }}
                    height={{ base: "10px", sm: "12px", md: "16px" }}
                    src="/star-fill.svg"
                    alt={"star"}
                  />
                </HStack>
              )}
            </HStack>

            {!outOfStock && hasOldPrice && (
              <HStack align={"center"} justify={"space-between"}>
                <Text
                  fontWeight="500"
                  fontSize={{ base: "12px", sm: "14px", md: "14px" }}
                  letterSpacing={"4%"}
                  color={"#57575780"}
                  textDecoration={"line-through"}
                >
                  {/* ₦{oldPrice} */}
                </Text>
                {/* <Flex
                align={"center"}
                justify={"center"}
                py={"2px"}
                px={"4px"}
                bg={"#EE3B3B33"}
                borderRadius={"md"}
              >
                <Text
                  fontWeight="400"
                  fontSize={{ base: "10px", sm: "12px", md: "12px" }}
                  lineHeight={"20px"}
                  letterSpacing={"4%"}
                  color={"#EE3B3B"}
                >
                  {1}%
                </Text>
              </Flex> */}
              </HStack>
            )}
          </Stack>
        </ProgressLink>

        <Flex
          direction={{
            base: "column",
            sm: "column",
            md: "row",
          }}
          align={"center"}
          justify={"space-between"}
          gap={{ base: 2, sm: 2, md: 2 }}
          mt={"auto"}
        >
          <HStack
            align={"center"}
            gap={{ base: 1, sm: 2 }}
            width={{ base: "full", sm: "full", md: "auto" }}
          >
            <IconButton
              aria-label="Decrease quantity"
              onClick={inCart ? handleCartDecrement : handleSelectDecrement}
              disabled={isRemoving || outOfStock}
              border={"0.5px solid #575757"}
              variant={"outline"}
              borderRadius={"full"}
              size={{ base: "2xs", sm: "xs" }}
              flexShrink={0}
            >
              <FiMinus size={14} />
            </IconButton>

            <Text
              minW={"18px"}
              textAlign={"center"}
              fontWeight={500}
              fontSize={{ base: "12px", sm: "14px" }}
              color={"#0D0A0B"}
            >
              {inCart ? getItemQuantity(id) : selectQty}
            </Text>

            <IconButton
              aria-label="Increase quantity"
              onClick={inCart ? handleCartIncrement : handleSelectIncrement}
              disabled={
                outOfStock ||
                Boolean(
                  quantity &&
                  (inCart ? getItemQuantity(id) : selectQty) >= quantity,
                )
              }
              border={"0.5px solid #575757"}
              variant={"outline"}
              borderRadius={"full"}
              size={{ base: "2xs", sm: "xs" }}
              flexShrink={0}
            >
              <FiPlus size={14} />
            </IconButton>

            {outOfStock ? (
              <Text
                color={"#EE3B3B"}
                fontWeight="500"
                fontSize={{ base: "12px", sm: "14px" }}
                lineHeight={"16px"}
                letterSpacing={"4%"}
                textAlign="center"
                width="full"
              >
                Out of stock
              </Text>
            ) : (
              <Button
                className={"add-to-cart-btn"}
                disabled={outOfStock}
                onClick={inCart ? undefined : handleAddToCart}
                loading={isAdding}
                loadingText="Adding..."
                size={{ base: "sm", sm: "md" }}
                fontSize={{ base: "12px", sm: "14px" }}
                flex={"1"}
                style={{
                  backgroundColor: inCart ? "#bc4749" : "#97a97c",
                  cursor: inCart ? "default" : "pointer",
                }}
                _disabled={{
                  cursor: "not-allowed",
                  bgColor: "#b5b7b6",
                  pointerEvents: "none",
                }}
              >
                {inCart ? (
                  `In Cart (${getItemQuantity(id)})`
                ) : (
                  <>
                    <span className="btn-text">Add to Cart</span>
                    <span className="plus-icon">
                      <FiPlus size={16} />
                    </span>
                  </>
                )}
              </Button>
            )}
          </HStack>
        </Flex>
      </Stack>
    </Flex>
  );
};

export default ProductCard;
