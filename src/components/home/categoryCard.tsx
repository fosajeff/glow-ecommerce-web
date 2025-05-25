import { IProductCategory } from "@/utils/types";
import { Image, Link, Text, VStack } from "@chakra-ui/react";
import React from "react";

type Props = {
  category: IProductCategory;
};

const CategoryCard = ({ category }: Props) => {
  if (!category) return null;

  const { name } = category;
  return (
    <Link
      href={`/shop?category=${name}`}
      display={"flex"}
      borderRadius={{ base: "2xl", sm: "2xl", md: "3xl" }}
      p={4}
      minWidth={{ base: "120px", sm: "120px", md: "210px" }}
      height={{ base: "100px", sm: "100px", md: "170px" }}
      alignItems={"center"}
      justifyContent={"center"}
      textDecoration={"none"}
      bg={"#F4F4F4"}
      focusRing={"none"}
    >
      <VStack>
        <Image
          src="/milk.svg"
          width={{ base: "36px", sm: "36px", md: "65px" }}
          height={{ base: "36px", sm: "36px", md: "65px" }}
        />
        <Text
          fontSize={{ base: "12px", sm: "12px", md: "22px" }}
          fontWeight={"400"}
          fontFamily={"var(--font-dm-serif-display)"}
          letterSpacing={"1px"}
          textAlign={"center"}
          lineHeight={"24px"}
        >
          {name}
        </Text>
      </VStack>
    </Link>
  );
};

export default CategoryCard;
