import { IProductCategory } from "@/utils/types";
import { Box, Flex, Image, Stack, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";

type Props = {
  category: IProductCategory;
};

const CategoryCard = ({ category }: Props) => {
  if (!category) return null;

  const { name, images } = category;
  const imageUrl = images?.length > 0 ? images?.[0] : "/fallback.png";

  return (
    // <Link href={`/shop?category=${name}`}>
    //   <Box
    //     display={"flex"}
    //     borderRadius={{ base: "2xl", sm: "2xl", md: "3xl" }}
    //     p={4}
    //     minWidth={{ base: "160px", md: "210px" }}
    //     height={{ base: "130px", md: "170px" }}
    //     alignItems={"center"}
    //     justifyContent={"center"}
    //     textDecoration={"none"}
    //     bg={"#F4F4F4"}
    //     focusRing={"none"}
    //   >
    //     <VStack>
    //       <Image
    //         src="/milk.svg"
    //         width={{ base: "36px", sm: "36px", md: "65px" }}
    //         height={{ base: "36px", sm: "36px", md: "65px" }}
    //       />
    //       <Text
    //         fontSize={{ base: "16px", md: "22px" }}
    //         fontWeight={"400"}
    //         fontFamily={"var(--font-dm-serif-display)"}
    //         letterSpacing={"1px"}
    //         textAlign={"center"}
    //         lineHeight={{ base: "18px", md: "24px" }}
    //       >
    //         {name}
    //       </Text>
    //     </VStack>
    //   </Box>
    // </Link>
    <Link href={`/shop?category=${encodeURIComponent(name)}`}>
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
          >
            {name}
          </Text>
        </Stack>
      </Flex>
    </Link>
  );
};

export default CategoryCard;
