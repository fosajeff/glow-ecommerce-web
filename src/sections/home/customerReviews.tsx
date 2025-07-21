"use client";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Flex,
  HStack,
  IconButton,
  Image,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";

const reviews = [
  {
    name: "Ezekiel Adesanya",
    review:
      "Hi Jenny's Glow, just want to say a big `wow` to your product (Baby lotion) which my princess has been making use of... It's so fucking lit! Confirmed, you're the best",
    location: "Lagos",
  },
  {
    name: "Dike Adaobi",
    review:
      "Cant stop loving my skin.. I just finished using one container of oshaprapra soap and lightening buttered body and face cream. My daily routine products Glow oil and vitamin C in the morning Lightening buttered body and face cream at night French night cream at night Oshaprapra soap morning and night Pink lips more than 20 times a day Jennysglownigeria for life",
    location: "",
  },
  {
    name: "Lydia Lamidi",
    review: "Wow, i am so happy. All thanks to Jenny's glow",
    location: "Sweden",
  },
  {
    name: "Sharon Peace Felix",
    review:
      "To be very honest..Jenny glow is a cream for every body...I keep getting compliment about my face ever since I started using the facial set...God bless you Jenny's glow",
    location: "Benin City",
  },
  {
    name: "Blessing",
    review:
      "I use to have a black knuckles, I got the knuckles set and it work miraculously",
    location: "Nigeria",
  },
  {
    name: "Itz_chiefdaddy",
    review:
      "Skin plug is mad oo..I no longer use filter..all thanks to Jennysglow skin care!",
    location: "Lekki, Lagos",
  },
  {
    name: "Juliet Ify",
    review:
      "Jenny ur product is out of this world!! the lightening face cream is bomb... thank u Jenny may God continue to use u to restore people’s confidence",
    location: "Awka, Anambra",
  },
  {
    name: "Hormortaryhor_",
    review:
      "Consistency is the key when using @jenny’sglow products. Be consistent and you will love your skin. 3months using the oshaprapra soap and lightening scrub and I love my skin. Join the glow gang now!!",
    location: "Lagos",
  },
  {
    name: "Cindy Jewel",
    review:
      "After using your products see my face nah! Tumeric harbel soap, lightening face cream and facial cleanser",
    location: "",
  },
];

const CustomerReviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Navigate to the next Review
  const nextReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  // Navigate to the previous Review
  const prevReview = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  // Navigate to a specific Review
  const goToReview = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <SectionWrapper bg="secondary">
      <Stack
        as={"section"}
        width={"full"}
        py={{ base: 8, sm: 8, md: 12 }}
        spaceY={{ base: 6, sm: 6, md: 12 }}
      >
        <VStack spaceY={2}>
          <Text
            as="h2"
            fontWeight={"400"}
            fontSize={{ base: "20px", sm: "30px", md: "36px" }}
            lineHeight={{ base: "18px", sm: "24px", md: "28px" }}
            color={"#1E1E1E"}
            fontFamily={"var(--font-dm-serif-display)"}
            textAlign={{ base: "center", sm: "center", md: "left" }}
          >
            Customer Reviews
          </Text>
        </VStack>
        <Flex
          as={"section"}
          width={"full"}
          gap={4}
          align={{ base: "center", sm: "center", md: "stretch" }}
          justify={"center"}
          direction={{ base: "column", sm: "center", md: "row" }}
        >
          <Stack spaceY={4} height={"full"} justify={"space-between"}>
            <Flex
              bg={"white"}
              borderRadius={"3xl"}
              width={"full"}
              maxWidth={{ base: "full", sm: "full", md: "550px" }}
              minWidth={{ base: "full", md: "550px" }}
              height={{ base: "auto", sm: "auto", md: "auto" }}
              py={12}
              px={6}
              direction={"column"}
              justify={"space-between"}
              gap={4}
            >
              <VStack>
                <Image
                  src="/Stars.svg"
                  width={{ base: "110px", sm: "110px", md: "180px" }}
                  height={{ base: "20px", sm: "20px", md: "32px" }}
                />
                <Text
                  fontFamily={"var(--font-dm-serif-display)"}
                  fontSize={{ base: "18px", sm: "18px", md: "20px" }}
                  lineHeight={{ base: "20px", sm: "20px", md: "28px" }}
                  letterSpacing="2.5px"
                  color="#282828"
                >
                  {reviews[currentIndex]?.name}
                </Text>
                <Text
                  fontSize={{ base: "12px", sm: "14px", md: "14px" }}
                  lineHeight="18px"
                  letterSpacing="1px"
                  color="#848484"
                >
                  {reviews[currentIndex]?.location}
                </Text>
              </VStack>
              <Stack>
                <Text
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "14px", md: "14px" }}
                  lineHeight={{ base: "20px", sm: "20px", md: "24px" }}
                  letterSpacing="1.5px"
                  color="#575757"
                >
                  {reviews[currentIndex]?.review}
                </Text>
              </Stack>
            </Flex>

            <Flex
              mt={"auto"}
              width={"full"}
              height={"45px"}
              bg={"white"}
              borderRadius={"3xl"}
              justify={"center"}
              align={"center"}
              gap={10}
              transition={"3s all ease-in"}
            >
              <HStack align={"center"} gap={1}>
                {reviews.map((_, index) => (
                  <Box
                    key={index}
                    width={currentIndex === index ? "35px" : "10px"}
                    height="10px"
                    borderRadius={currentIndex === index ? "20px" : "50%"}
                    bg={currentIndex === index ? "#969696" : "#D9D9D9"}
                    margin="0 2px"
                    cursor="pointer"
                    onClick={() => goToReview(index)}
                  />
                ))}
              </HStack>

              <HStack gap={3}>
                <IconButton
                  size={"xs"}
                  border={"1px solid #979DAC"}
                  borderRadius={"full"}
                  bg={"white"}
                  aria-label="Previous"
                  onClick={prevReview}
                >
                  <GoChevronLeft color="#0D0A0B" size={"24px"} />
                </IconButton>
                <IconButton
                  size={"xs"}
                  border={"1px solid #979DAC"}
                  borderRadius={"full"}
                  bg={"white"}
                  aria-label="Next"
                  onClick={nextReview}
                >
                  <GoChevronRight color="#0D0A0B" size={"24px"} />
                </IconButton>
              </HStack>
            </Flex>
          </Stack>

          <Stack
            spaceY={4}
            width={{ base: "full", sm: "full", md: "fit-content" }}
          >
            <Flex
              width={{ base: "full", sm: "full", md: "" }}
              borderRadius="3xl"
              maxWidth={{ base: "full", sm: "full", md: "700px" }}
              height={{ base: "350px", sm: "350px", md: "400px" }}
              overflow="hidden"
              position="relative"
            >
              {/* Image */}
              <Image
                src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/customer-review.webp"
                alt="Hero Image"
                width="100%"
                height="100%"
                objectFit="cover"
              />

              {/* Gradient Overlay */}
              <Box
                position="absolute"
                top={0}
                left={0}
                width="100%"
                height="100%"
                background="linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 60%, rgba(151, 169, 124, 0.8) 80%, rgba(181, 201, 154, 0.9) 100%)"
              />

              <Image
                src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/left.webp"
                alt="left"
                width="35%"
                height="35%"
                objectFit="cover"
                position={"absolute"}
                top={0}
                left={0}
              />

              <Image
                src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/right.webp"
                alt="right"
                width="35%"
                height="35%"
                objectFit="cover"
                position={"absolute"}
                top={0}
                right={0}
              />

              {/* Text */}
              <Text
                position="absolute"
                bottom={0}
                fontSize={{ base: "14px", sm: "14px", md: "16px" }}
                lineHeight={{ base: "18px", sm: "18px", md: "28px" }}
                letterSpacing="1px"
                color="white"
                padding="20px"
                zIndex={1}
              >
                Our customers are at the heart of everything we do. Here’s what
                they’re saying about their glow journey!
              </Text>
            </Flex>
          </Stack>
        </Flex>
      </Stack>
    </SectionWrapper>
  );
};

export default CustomerReviews;
