import React from "react";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Image, Stack, Text, VStack } from "@chakra-ui/react";

const Partners = () => {
  return (
    <SectionWrapper>
      <Stack
        width={"full"}
        py={{ base: 8, sm: 8, md: 12 }}
        spaceY={{ base: 6, sm: 6, md: 12 }}
      >
        <VStack spaceY={2}>
          <Text
            as={"h2"}
            fontWeight={"400"}
            fontSize={{ base: "20px", sm: "30px", md: "36px" }}
            lineHeight={{ base: "18px", sm: "24px", md: "28px" }}
            color={"#1E1E1E"}
            fontFamily={"var(--font-dm-serif-display)"}
          >
            Our Partners
          </Text>
          <Text
            as={"p"}
            fontWeight={"400"}
            fontSize={{ base: "12px", sm: "14", md: "14px" }}
            lineHeight={{ base: "16px", sm: "18px", md: "24px" }}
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
            src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/partners/paystack.svg"
            alt="Paystack logo"
            width={{ base: "110px", sm: "150px", md: "200px" }}
            height={{ base: "18px", sm: "25px", md: "35px" }}
          />
          <Image
            src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/partners/uba.svg"
            alt="UBA bank logo"
            width={{ base: "60px", sm: "80px", md: "80px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/partners/zenith.svg"
            alt="Zenith bank logo"
            width={{ base: "60px", sm: "80px", md: "80px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/partners/fidelity.svg"
            alt="Fidelity bank logo"
            width={{ base: "100px", sm: "100px", md: "120px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/partners/gtb.svg"
            alt="GTBank logo"
            width={{ base: "70px", sm: "80px", md: "100px" }}
            height={{ base: "25px", sm: "25px", md: "35px" }}
          />
          <Image
            src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/partners/dhl.svg"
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
