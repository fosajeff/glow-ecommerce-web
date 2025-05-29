"use client";

import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { IProduct } from "@/utils/types";
import {
  Button,
  Flex,
  HStack,
  Icon,
  Image,
  Link,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React from "react";
import { FiPlus } from "react-icons/fi";
import { HiHeart } from "react-icons/hi";
import { toaster } from "../ui/toaster";

interface Props {
  product: IProduct;
}

const ProductCard = ({ product }: Props) => {
  if (!product) return null;

  const { id, name, price, images, status } = product;
  const outOfStock = status === "OUT_OF_STOCK";
  const hasOldPrice = true;

  const { isAuthenticated } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(id);

  const { addToCart, isInCart, getItemQuantity, isAdding } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      return toaster.create({
        title: "Login to add item to cart!",
        type: "warning",
      });
    }
    e.preventDefault();
    e.stopPropagation();
    addToCart({ stockId: product.id, quantity: 1 });
  };

  const handleToggleWishlist = (
    e: React.MouseEvent,
    id: string,
    inWishlist: boolean
  ) => {
    if (!isAuthenticated) {
      return toaster.create({
        title: "Login to add item to wishlist!",
        type: "warning",
      });
    }
    e.preventDefault();
    toggleWishlist({ productId: id, inWishlist });
  };

  return (
    <Flex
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
        <HiHeart color={inWishlist ? "#3a6e3d" : "#1e1e1e80"} />
      </Icon>
      <Link href={`/shop/${name}`} textDecoration={"none"}>
        <Image
          width={"full"}
          height={{ base: "170px", sm: "200px", md: "240px" }}
          objectFit="cover"
          src={images?.[0] || "/fallback.png"}
          alt={name}
          onError={(e) => {
            const target = e.currentTarget;
            target.onerror = null;
            target.src = "/fallback.png";
          }}
        />
      </Link>

      <Stack
        py={{ base: 2, sm: 4 }}
        px={{ base: 2, sm: 3 }}
        height={"full"}
        bg={"white"}
      >
        <Stack spaceY={0}>
          <Text
            fontSize={{ base: "14px", sm: "16px" }}
            lineHeight={{ base: "18px", sm: "22px", md: "24px" }}
            textTransform={"uppercase"}
            letterSpacing={"0.5px"}
            fontWeight={500}
            color={"#575757"}
          >
            {name}
          </Text>
          <Separator />
          <HStack align={"center"} justify={"space-between"}>
            <Text
              fontWeight="700"
              fontSize={{ base: "18px", sm: "20px", md: "22px" }}
              lineHeight={{ base: "16px", sm: "16px", md: "20px" }}
              letterSpacing={"4%"}
            >
              ₦{price?.toLocaleString()}
            </Text>

            {Number(product?.rating) > 0 && (
              <HStack gap={1}>
                <Text
                  fontWeight="600"
                  fontSize={{ base: "12px", sm: "12px", md: "14px" }}
                  lineHeight={"normal"}
                  letterSpacing={"4%"}
                  color={"#57575780"}
                >
                  {product?.rating}
                </Text>

                <Image
                  width={{ base: "12px", sm: "14px", md: "17px" }}
                  height={{ base: "12px", sm: "12px", md: "16px" }}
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

        <Flex
          direction={{
            base: "column-reverse",
            sm: "column-reverse",
            md: "row",
          }}
          align={"center"}
          justify={"space-between"}
          gap={2}
          mt={"auto"}
        >
          <Button
            className={"add-to-cart-btn"}
            disabled={outOfStock}
            onClick={handleAddToCart}
            loading={isAdding}
            loadingText="Adding..."
            _disabled={{
              cursor: "not-allowed",
              bgColor: "#3a6e3d99",
              pointerEvents: "none",
            }}
          >
            {isInCart(id) ? (
              `In Cart (${getItemQuantity(id)})`
            ) : (
              <>
                <span className="btn-text">Add to Cart</span>
                <span className="plus-icon">
                  <FiPlus size={20} />
                </span>
              </>
            )}
          </Button>

          {outOfStock && (
            <Text
              color={"#EE3B3B"}
              fontWeight="500"
              fontSize={"14px"}
              lineHeight={"16px"}
              letterSpacing={"4%"}
            >
              Out of stock
            </Text>
          )}
        </Flex>
      </Stack>
    </Flex>
  );
};

export default ProductCard;
