import { IProductCategory } from "@/utils/types";
import { Box, Image, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";

type Props = {
  category: IProductCategory;
};

const CategoryCard = ({ category }: Props) => {
  if (!category) return null;

  const { name } = category;
  return (
    <Link href={`/shop?category=${name}`}>
      <Box
        display={"flex"}
        borderRadius={{ base: "2xl", sm: "2xl", md: "3xl" }}
        p={4}
        minWidth={{ base: "160px", md: "210px" }}
        height={{ base: "130px", md: "170px" }}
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
            fontSize={{ base: "16px", md: "22px" }}
            fontWeight={"400"}
            fontFamily={"var(--font-dm-serif-display)"}
            letterSpacing={"1px"}
            textAlign={"center"}
            lineHeight={{ base: "18px", md: "24px" }}
          >
            {name}
          </Text>
        </VStack>
      </Box>
    </Link>
  );
};

export default CategoryCard;
