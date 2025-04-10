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
import { PiHeartDuotone } from "react-icons/pi";

interface Props {
  productId: string;
  productName: string;
  price: number;
  imageSrc: string;
  rating: string;
  hasOldPrice?: boolean;
  oldPrice?: number;
  percentage?: string;
  outOfStock?: boolean;
}

const ProductCard = ({
  productId,
  productName,
  price,
  rating,
  imageSrc,
  hasOldPrice,
  oldPrice,
  percentage,
  outOfStock,
}: Props) => {
  return (
    <Flex
      maxHeight={"480px"}
      maxWidth={"306px"}
      borderRadius={"16px"}
      border={"2px solid #1E1E1E26"}
      direction={"column"}
      overflow={"hidden"}
      position={"relative"}
    >
      <Icon
        position={"absolute"}
        top={2}
        left={2}
        cursor={"pointer"}
        // _hover={{ color: "" }}
        size="lg"
      >
        <PiHeartDuotone
          size={24}
          color="#1E1E1E80"
          fill="#1E1E1E80"
          stroke="#000"
        />
      </Icon>
      <Link href={`/product/${productId}`} textDecoration={"none"}>
        {/* Favourite icon */}

        <Image
          width={"full"}
          maxHeight={"250px"}
          objectFit="cover"
          src={imageSrc}
          alt="Product Image"
        />
      </Link>

      <Stack py={4} px={3} height={"full"} bg={"white"}>
        <Stack spaceY={0}>
          <Text
            fontSize={{ base: "12px", sm: "16px", md: "16px" }}
            lineHeight={{ base: "18px", sm: "22px", md: "24px" }}
            textTransform={"uppercase"}
            letterSpacing={"0.5px"}
            color={"#575757"}
          >
            {productName}
          </Text>
          <Separator />
          <HStack align={"center"} justify={"space-between"}>
            <Text
              fontWeight="700"
              fontSize={{ base: "18px", sm: "20px", md: "22px" }}
              lineHeight={{ base: "16px", sm: "16px", md: "20px" }}
              letterSpacing={"4%"}
            >
              ₦{price}
            </Text>
            <HStack gap={1}>
              <Text
                fontWeight="600"
                fontSize={{ base: "12px", sm: "12px", md: "14px" }}
                lineHeight={"normal"}
                letterSpacing={"4%"}
                color={"#57575780"}
              >
                {rating}
              </Text>

              <Image
                width={{ base: "12px", sm: "14px", md: "17px" }}
                height={{ base: "12px", sm: "12px", md: "16px" }}
                src="/star-fill.svg"
                alt={"star"}
              />
            </HStack>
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
                ₦{oldPrice}
              </Text>
              <Flex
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
                  {percentage}%
                </Text>
              </Flex>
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
          mt={"auto"}
        >
          <Button
            className={"add-to-cart-btn"}
            disabled={outOfStock}
            _disabled={{
              cursor: "not-allowed",
              bgColor: "#3a6e3d78",
              pointerEvents: "none",
            }}
          >
            <span className="btn-text">Add to Cart</span>
            <span className="plus-icon">
              <FiPlus size={20} />
            </span>
          </Button>

          {outOfStock && (
            <Text
              color={"#EE3B3B"}
              fontWeight="500"
              fontSize={"14px"}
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
