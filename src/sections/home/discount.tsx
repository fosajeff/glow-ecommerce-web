import React from "react";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Flex, Stack, Text, VStack } from "@chakra-ui/react";
import DiscountCard from "@/components/home/discountCard";

const Discount = async () => {
  return (
    <>
      <SectionWrapper>
        <Stack
          width={"full"}
          py={{ base: 8, sm: 8, md: 12 }}
          spaceY={{ base: 1 }}
          mb={10}
        >
          <VStack>
            <Text
              as={"h2"}
              fontWeight={"900"}
              fontSize={{ base: "55px", sm: "100px", md: "120px" }}
              lineHeight={{ base: "50px", sm: "64px", md: "68px" }}
              color={"secondary"}
              textTransform={"uppercase"}
            >
              Our Products
            </Text>
          </VStack>

          <Flex gap={4} mt={-20} direction={{ base: "column", md: "row" }}>
            <DiscountCard
              isPrimary
              details={{
                title: "Dark Spot Solutions",
                description:
                  "Target stubborn acne marks and fade dark spots with our powerful spot-correcting treatments!",
                image:
                  "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/ebony.webp",
              }}
            />
            <DiscountCard
              details={{
                title: "Jenny’s Whitening Set",
                description:
                  "Achieve a brighter, more even skin tone with our gentle yet effective brightening and toning skincare collection!",
                image:
                  "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/white.webp",
              }}
            />
          </Flex>
        </Stack>
      </SectionWrapper>
    </>
  );
};

export default Discount;
