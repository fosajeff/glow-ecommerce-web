import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Heading, Image, Stack, Text } from "@chakra-ui/react";
import React from "react";

const RedefinigBeauty = () => {
  return (
    <SectionWrapper bg="white">
      <Stack
        width={{ base: "full", lg: "941px" }}
        mx={"auto"}
        py={12}
        gap={{ base: 4, md: 6 }}
      >
        <Text
          fontSize={{ base: "14px", sm: "16px" }}
          fontWeight={700}
          color={"#619303"}
          textAlign={"center"}
          textTransform={"uppercase"}
          mb={{ base: 2, md: 4 }}
        >
          Our goal
        </Text>
        <Heading
          fontSize={{ base: "20px", md: "32px", lg: "48px" }}
          fontWeight={400}
          fontFamily={"var(--font-dm-serif-display)"}
          color={"#1E1E1E"}
          textAlign={"center"}
        >
          Redefining Beauty
        </Heading>
        <Text
          textAlign={"center"}
          fontSize={{ base: "14px", md: "16px" }}
          color={"#575757"}
        >
          At{" "}
          <Text as={"span"} color={"#619303"}>
            Jenny’s Glow
          </Text>
          , we create skincare that does more than care for your skin—it reminds
          you of what’s true: You are Beautiful. Because beauty begins with
          believing it.".
        </Text>
        <Stack width={"full"} align="center" justify="center" mx={"auto"}>
          <Image
            src="/redefining.webp"
            width={{ base: "full", md: "830px" }}
            height={{ base: "auto", md: "full" }}
            objectFit={"cover"}
          />
        </Stack>
      </Stack>
    </SectionWrapper>
  );
};

export default RedefinigBeauty;
