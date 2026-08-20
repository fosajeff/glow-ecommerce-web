"use client";

import {
  Stack,
  Flex,
  IconButton,
  HStack,
  Image,
  Text,
  Button,
  useBreakpointValue,
  NumberInput,
  Spinner,
  Box,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { FiMinus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { useDebouncedCallback } from "use-debounce";

import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { toaster } from "../ui/toaster";
import { useAuth } from "@/features/auth/useAuth";
import PriceDisplay from "../shared/PriceDisplay";
import useActiveDiscount from "@/features/discount/useActiveDiscount";

type Props = {
  product: any;
  isWishlist?: boolean;
};

export const CartItem = ({ product, isWishlist = false }: Props) => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const productId = product?.stock?.id;

  const {
    getItemQuantity,
    removeFromCart,
    isInCart,
    isAdding,
    isRemoving,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const activeDiscountContext = useActiveDiscount();
  const { isAuthenticated } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(productId);

  const [localQuantity, setLocalQuantity] = useState<number>(
    getItemQuantity(productId) || 1
  );
  const [pendingDelta, setPendingDelta] = useState<number>(0);

  // Keep in sync with the cart when quantity changes elsewhere (e.g. a
  // product card outside this list updating the same item), but don't
  // clobber a local edit that hasn't synced to the server yet.
  useEffect(() => {
    if (pendingDelta === 0 && product?.quantity != null) {
      setLocalQuantity(product.quantity);
    }
  }, [product?.quantity]);

  // Debounce the sync operation
  const debouncedSync = useDebouncedCallback(() => {
    if (pendingDelta !== 0) {
      if (pendingDelta > 0) {
        increaseQuantity(
          {
            stockId: productId,
            quantity: pendingDelta,
          },
          product
        ); // Pass product for local cart
      } else {
        decreaseQuantity({
          stockId: productId,
          quantity: Math.abs(pendingDelta),
        });
      }
      setPendingDelta(0);
    }
  }, 1000);

  const syncQuantity = (delta: number) => {
    if (!isAuthenticated) {
      // For local cart, update immediately without debouncing
      if (delta > 0) {
        increaseQuantity({ stockId: productId, quantity: delta }, product);
      } else {
        decreaseQuantity({ stockId: productId, quantity: Math.abs(delta) });
      }
      return;
    }

    // For authenticated users, use debounced sync
    setPendingDelta((prev) => prev + delta);
    debouncedSync();
  };

  const handleIncrement = () => {
    if (!product?.stock?.quantity) {
      toaster.create({
        title: "Product unavailable",
        description: "This product is currently out of stock",
        type: "warning",
      });
      return;
    }

    if (localQuantity >= product?.stock?.quantity) {
      toaster.create({
        title: "Insufficient stock",
        description: `Only ${product?.stock?.quantity} items available`,
        type: "warning",
      });
      return;
    }

    const newQuantity = localQuantity + 1;
    setLocalQuantity(newQuantity);
    syncQuantity(1);
  };

  const handleDecrement = () => {
    const newQuantity = Math.max(1, localQuantity - 1);
    if (newQuantity !== localQuantity) {
      setLocalQuantity(newQuantity);
      syncQuantity(-1);
    }
  };

  const handleAddToCart = () => {
    if (!product?.stock?.quantity) {
      toaster.create({
        title: "Product unavailable",
        description: "This product is currently out of stock",
        type: "warning",
      });
      return;
    }

    if (localQuantity > product?.stock?.quantity) {
      toaster.create({
        title: "Insufficient stock",
        description: `Only ${product?.stock?.quantity} items available`,
        type: "warning",
      });
      return;
    }

    if (isAuthenticated) {
      addToCart({ stockId: product.stock.id, quantity: localQuantity });
    } else {
      addToCart(
        { stockId: product.stock.id, quantity: localQuantity },
        product
      );
      toaster.create({
        title: "Item added to cart",
        type: "success",
      });
    }
  };

  const handleRemoveItem = () => {
    removeFromCart({ stockId: product.stock.id, quantity: localQuantity });
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (!product?.stock?.quantity) return;

    const clampedQuantity = Math.max(
      1,
      Math.min(newQuantity, product.stock.quantity)
    );
    const delta = clampedQuantity - localQuantity;

    if (delta !== 0) {
      setLocalQuantity(clampedQuantity);
      syncQuantity(delta);
    }
  };

  return (
    <Flex
      border={"1px solid #1E1E1E4D"}
      borderRadius={"3xl"}
      direction="row"
      alignItems="center"
      gap={4}
      p={{ base: 3, sm: 5 }}
    >
      <Image
        src={product?.stock?.images?.[0]}
        alt={product?.name}
        width={{ base: "82px", sm: "104px" }}
        height={{ base: "80px", sm: "100px" }}
        borderRadius={"10px"}
      />
      <Stack width={"full"} spaceY={{ base: 2, sm: 2, md: 4 }}>
        <Flex gap={6} align={"flex-start"} justify={"space-between"}>
          <Text
            color={"#575757"}
            fontWeight={400}
            lineHeight={{ base: "16px", sm: "24px" }}
            fontSize={{ base: "14px", sm: "16px" }}
          >
            {product?.stock?.name}
          </Text>
          <IconButton
            size="sm"
            variant="plain"
            height={"auto"}
            onClick={(e) => {
              if (isWishlist) {
                e.preventDefault();
                toggleWishlist({ productId, inWishlist });
              } else {
                handleRemoveItem();
              }
            }}
          >
            {isRemoving ? (
              <Spinner color={"primary"} />
            ) : (
              <Image
                src="/trash.svg"
                width={{ base: "20px", sm: "20px", md: "24px" }}
                height={{ base: "20px", sm: "20px", md: "24px" }}
              />
            )}
          </IconButton>
        </Flex>
        <Flex
          justify={"space-between"}
          align={{ base: "flex-start", sm: "center" }}
          direction={{ base: "column", sm: "row" }}
          gap={{ base: 2, sm: 0 }}
        >
          <Box flex="1" minW="0">
            <PriceDisplay
              price={product?.stock?.price}
              activeDiscount={activeDiscountContext?.activeDiscount}
              discountPrice={activeDiscountContext?.getDiscountProductPrice(
                product?.stock?.price
              )}
            />
          </Box>

          {isWishlist ? (
            <Button
              borderRadius={"20px"}
              color={"white"}
              bg={"primary"}
              fontSize={{ base: "12px", sm: "14px", md: "16px" }}
              fontWeight={{ base: 500, sm: 600 }}
              py={{ base: 1, sm: 2 }}
              height={{ base: "auto" }}
              size={{ base: "sm", sm: "md" }}
              onClick={handleAddToCart}
              disabled={
                product?.status == "OUT_OF_STOCK" ||
                product?.stock?.quantity < 1
              }
              loadingText="Adding..."
              loading={isAdding}
            >
              {isInCart(productId) ? (
                `In Cart (${getItemQuantity(productId)})`
              ) : isMobile ? (
                <>
                  Add{" "}
                  <Image
                    src="/shopping-cart.svg"
                    alt="cart"
                    width={{ base: "16px", sm: "20px" }}
                    height={{ base: "16px", sm: "20px" }}
                  />
                </>
              ) : (
                <>Add to cart</>
              )}
            </Button>
          ) : (
            <HStack gap={{ base: 0.5, sm: 1 }} flexShrink={0}>
              <IconButton
                onClick={handleDecrement}
                border={"0.5px solid #575757"}
                variant={"outline"}
                borderRadius={"full"}
                size={{ base: "2xs", sm: "xs" }}
                disabled={isAdding || isRemoving}
              >
                <FiMinus size={isMobile ? 12 : 16} />
              </IconButton>
              <NumberInput.Root
                maxW={{ base: "30px", sm: "35px" }}
                p={0}
                min={1}
                value={localQuantity?.toString()}
                onValueChange={(e) => handleQuantityChange(parseInt(e.value))}
              >
                <NumberInput.Input
                  p={0}
                  textAlign={"center"}
                  fontWeight={500}
                  color={"#0D0A0B"}
                  fontSize={{ base: "12px", sm: "14px", md: "16px" }}
                  focusRing={"none"}
                  border={"none"}
                />
              </NumberInput.Root>

              <IconButton
                onClick={handleIncrement}
                border={"0.5px solid #575757"}
                variant={"outline"}
                borderRadius={"full"}
                size={{ base: "2xs", sm: "xs" }}
                disabled={isAdding || isRemoving}
              >
                <GoPlus size={isMobile ? 12 : 16} />
              </IconButton>
            </HStack>
          )}
        </Flex>
      </Stack>
    </Flex>
  );
};

export const CartItemSmall = ({ product }: Props) => {
  const [value, setValue] = useState(1);

  const handleIncrement = () => {
    setValue(value + 1);
  };
  const handleDecrement = () => {
    setValue(value > 1 ? value - 1 : 1);
  };

  return (
    <Stack>
      <Image
        src={product?.stocks?.images[0]}
        width={"104px"}
        height={"100px"}
        borderRadius={"10px"}
      />
      <Text
        color={"#1E1E1E"}
        fontWeight={600}
        fontSize={{ base: "18px", sm: "20px" }}
      >
        {" "}
        ₦14,000
      </Text>
      <HStack gap={4}>
        <IconButton
          onClick={handleDecrement}
          border={"0.5px solid #575757"}
          variant={"outline"}
          borderRadius={"full"}
          size={"xs"}
        >
          <FiMinus />
        </IconButton>

        <Text
          fontWeight={500}
          color={"#0D0A0B"}
          fontSize={{ base: "14px", sm: "16px" }}
        >
          {value}
        </Text>
        <IconButton
          onClick={handleIncrement}
          border={"0.5px solid #575757"}
          variant={"outline"}
          borderRadius={"full"}
          size={"xs"}
        >
          <GoPlus />
        </IconButton>
      </HStack>
    </Stack>
  );
};
