import ProductCard from "@/components/shared/productCard";
import React from "react";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Button,
  Flex,
  Image,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";

const Partners = () => {
  return (
    <SectionWrapper bg="#F8FFF4">
      <Stack
        width={"full"}
        py={{ base: 8, sm: 8, md: 12 }}
        spaceY={{ base: 6, sm: 6, md: 12 }}
      >
        <VStack spaceY={2}>
          <Text
            as={"h2"}
            fontWeight={"400"}
            fontSize={{ base: "20px", sm: "20px", md: "36px" }}
            lineHeight={{ base: "18px", sm: "18px", md: "28px" }}
            color={"#1E1E1E"}
            fontFamily={"var(--font-dm-serif-display)"}
          >
            Our Partners
          </Text>
          <Text
            as={"p"}
            fontWeight={"400"}
            fontSize={{ base: "12px", sm: "12px", md: "14px" }}
            lineHeight={{ base: "16px", sm: "16px", md: "24px" }}
            textAlign={"center"}
            letterSpacing={"1px"}
            color={"#282828"}
          >
            These Brands Believe in Our Glow!
          </Text>
        </VStack>

        <Box
          display={{ base: "grid", sm: "grid", md: "grid", lg: "flex" }}
          gridTemplateColumns={{
            base: "repeat(3,1fr)",
            sm: "repeat(3,1fr)",
            md: "repeat(3,1fr)",
          }}
          width={"full"}
          justifyContent={"space-between"}
          justifyItems={"center"}
          alignItems={"center"}
          columnGap={4}
          rowGap={{ base: 8, sm: 8, md: 8 }}
        >
          <Image
            src="/paystack.svg"
            alt="Paystack logo"
            width={{ base: "110px", sm: "150px", md: "200px" }}
            height={{ base: "18px", sm: "25px", md: "35px" }}
          />
          <Image
            src="/uba.svg"
            alt="UBA bank logo"
            width={{ base: "60px", sm: "80px", md: "80px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="/zenith.svg"
            alt="Zenith bank logo"
            width={{ base: "60px", sm: "80px", md: "80px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="/fidelity.svg"
            alt="Fidelity bank logo"
            width={{ base: "100px", sm: "100px", md: "120px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="/gtb.svg"
            alt="GTBank logo"
            width={{ base: "70px", sm: "80px", md: "100px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="/dhl.svg"
            alt="DHL logo"
            width={{ base: "140px", sm: "140px", md: "160px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
        </Box>
      </Stack>
    </SectionWrapper>
  );
};

export default Partners;
