"use client";

import {
  Box,
  Button,
  Flex,
  HStack,
  Image,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";
import React from "react";
import { CartItem } from "./cartItem";

type Props = {
  handleTabChange: (tab: string) => void;
};

const ShoppingCart = ({ handleTabChange }: Props) => {
  return (
    <Stack
      mt={{ base: "-20px", md: "40px" }}
      mb={"40px"}
      spaceY={0}
      width={"full"}
    >
      <Flex
        width={"full"}
        gap={{ base: 6, sm: 8, md: 6, lg: 10 }}
        direction={{ base: "column", md: "column", lg: "row" }}
        align={"flex-start"}
      >
        {/* Cart items */}
        <Stack width={"full"} spaceY={4}>
          <CartItem
            product={{
              id: "1",
              name: "Small Brightening Milk Glowing Soap",
              price: 0,
              image: "/product1.webp",
              description: "",
            }}
          />
          <CartItem
            product={{
              id: "2",
              name: "Hot Choco Set",
              price: 0,
              image: "/product2.webp",
              description: "",
            }}
          />
        </Stack>

        {/* Summary */}
        <Stack
          border={"1px solid #1E1E1E4D"}
          borderRadius={"3xl"}
          gap={4}
          p={5}
          minWidth={{ base: "full", lg: "444px" }}
        >
          <Stack spaceY={1}>
            <Text
              color={"#1E1E1E"}
              fontWeight={700}
              fontSize={{ base: "14px", sm: "18px" }}
            >
              Summary
            </Text>
            <HStack justify={"space-between"}>
              <Text
                fontWeight={400}
                color={"#575757"}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Sub total
              </Text>
              <Text
                fontWeight={600}
                color={"#1E1E1E"}
                fontSize={{ base: "16px", sm: "18px" }}
              >
                ₦78,000.00
              </Text>
            </HStack>
            <Text
              fontWeight={400}
              color={"#575757"}
              fontSize={{ base: "14px", sm: "16px" }}
            >
              Delivery fees not added yet
            </Text>
          </Stack>

          <Stack spaceY={2}>
            <Box mt={6} width={"full"} height={"1px"} bg={"#1E1E1E4D"} />
            <HStack justify={"space-between"}>
              <Input
                type="text"
                placeholder="Coupon code"
                width={"full"}
                height={{ base: "40px", sm: "40px", md: "44px" }}
                borderRadius={"20px"}
                focusRingColor={"primary"}
                borderColor={"#5757574D"}
                _placeholder={{
                  color: "#9A9A9A",
                  fontSize: "14px",
                }}
              />

              <Button
                border={"1px solid #3A6E3D4D"}
                color={"primary"}
                borderRadius={"20px"}
                bg={"secondary"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
              >
                Apply
              </Button>
            </HStack>
            <Button
              borderRadius={"20px"}
              color={"white"}
              bg={"primary"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              onClick={() => handleTabChange("Shipping")}
            >
              Checkout (2)
            </Button>
          </Stack>

          <Stack mt={4} spaceY={2}>
            <HStack justify={"center"} gap={8}>
              <Image src="/master.svg" width={"89px"} height={"16px"} />
              <Image src="/visa.svg" width={"47px"} height={"16px"} />
              <Image src="/verve.svg" width={"46px"} height={"16px"} />
            </HStack>
            <Text
              textAlign={"center"}
              fontWeight={400}
              color={"#575757B2"}
              fontSize={"14px"}
            >
              Supports multiple payment methods
            </Text>
          </Stack>
        </Stack>
      </Flex>
    </Stack>
  );
};

export default ShoppingCart;
