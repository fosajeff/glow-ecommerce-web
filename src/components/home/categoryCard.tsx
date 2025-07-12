import { IProductCategory } from "@/utils/types";
import { Box, Flex, Image, Stack, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import ProgressLink from "../shared/progressLink";

type Props = {
  category: IProductCategory;
};

const CategoryCard = ({ category }: Props) => {
  if (!category) return null;

  const { name, images } = category;
  const imageUrl =
    images?.length > 0
      ? images?.[0]
      : "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/fallback.png";

  return (
    <ProgressLink
      href={`/shop?category=${encodeURIComponent(name)}`}
      aria-label={`View products for ${name}`}
      // itemProp="url"
    >
      <Flex
        minHeight={{ base: "150px", md: "200px" }}
        width={{ base: "160px", md: "210px" }}
        borderRadius={{ base: "2xl", sm: "2xl", md: "3xl" }}
        bg={"#fff"}
        border={"1px solid #1E1E1E26"}
        direction={"column"}
        overflow={"hidden"}
        position={"relative"}
      >
        <Image
          width={"full"}
          height={{ base: "110px", sm: "130px", md: "160px" }}
          objectFit="cover"
          src={imageUrl}
          alt={name}
          itemProp="image"
          loading="lazy"
        />

        <Stack
          py={{ base: 2, sm: 2 }}
          px={{ base: 2, sm: 2 }}
          height={"full"}
          bg={"white"}
        >
          <Text
            fontSize={{ base: "14px", sm: "16px" }}
            lineHeight={{ base: "18px", sm: "20px", md: "22px" }}
            letterSpacing={"0.5px"}
            textAlign={"center"}
            fontWeight={500}
            color={"#575757"}
            itemProp="name"
          >
            {name}
          </Text>
        </Stack>
      </Flex>
    </ProgressLink>
  );
};

export default CategoryCard;
