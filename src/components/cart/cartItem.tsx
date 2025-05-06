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
} from "@chakra-ui/react";
import React, { useState } from "react";
import { FiMinus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";

type Props = {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    description: string;
    isWishlist?: boolean;
  };
};

export const CartItem = ({ product }: Props) => {
  const [value, setValue] = useState(1);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const handleIncrement = () => {
    setValue(value + 1);
  };
  const handleDecrement = () => {
    setValue(value > 1 ? value - 1 : 1);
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
        src={product.image}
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
            {product.name}
          </Text>
          <IconButton size="sm" variant="plain" height={"auto"}>
            <Image
              src="/trash.svg"
              width={{ base: "20px", sm: "20px", md: "24px" }}
              height={{ base: "20px", sm: "20px", md: "24px" }}
            />
          </IconButton>
        </Flex>
        <Flex justify={"space-between"}>
          <Text
            color={"#1E1E1E"}
            fontWeight={600}
            fontSize={{ base: "16px", sm: "16px", md: "20px" }}
          >
            {" "}
            ₦14,000
          </Text>

          {product.isWishlist ? (
            <Button
              borderRadius={"20px"}
              color={"white"}
              bg={"primary"}
              fontSize={{ base: "14px", sm: "14px", md: "16px" }}
              fontWeight={{ base: 500, sm: 600 }}
              py={{ base: 1, sm: 2 }}
              height={{ base: "auto" }}
            >
              {isMobile ? (
                <>
                  Add{" "}
                  <Image
                    src="/shopping-cart.svg"
                    alt="cart"
                    width={{ base: "20px", sm: "20px" }}
                    height={{ base: "20px", sm: "20px" }}
                  />
                </>
              ) : (
                <>Add to cart</>
              )}
            </Button>
          ) : (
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
        src={product.image}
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
