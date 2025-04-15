"use client";

import ReviewCard from "@/components/products/reviewCard";
import Rating from "@/components/shared/rating";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  IconButton,
  Image,
  List,
  Menu,
  Portal,
  RatingGroup,
  Separator,
  Stack,
  Tabs,
  Text,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { IoIosArrowDown } from "react-icons/io";

const ProductDetails = () => {
  const [value, setValue] = useState(0);

  const handleIncrement = () => {
    setValue(value + 1);
  };
  const handleDecrement = () => {
    setValue(value > 0 ? value - 1 : 0);
  };
  return (
    <SectionWrapper bg={"white"}>
      <Flex gap={4} width={"full"} py={8}>
        <Stack width={"full"} flex={1.4} spaceY={4}>
          <Flex gap={3} height={"100%"} maxWidth={"600px"}>
            <Image
              src="/product1.webp"
              maxWidth="350px"
              height="415px"
              objectFit={"cover"}
              borderRadius={"2xl"}
            />
            <Stack gap={3}>
              <Image
                src="/product1.webp"
                width="160px"
                height="130px"
                objectFit={"cover"}
                borderRadius={"2xl"}
              />
              <Image
                src="/product1.webp"
                width="160px"
                height="130px"
                objectFit={"cover"}
                borderRadius={"2xl"}
              />
              <Image
                src="/product1.webp"
                width="160px"
                height="130px"
                objectFit={"cover"}
                borderRadius={"2xl"}
              />
            </Stack>
          </Flex>

          <Tabs.Root defaultValue="additional">
            <Tabs.List>
              <Tabs.Trigger value="additional">
                Additional Informations
              </Tabs.Trigger>
              <Tabs.Trigger value="reviews">Reviews(12)</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="additional">
              {/* ADDITIONAL INFO */}
              <Stack separator={<Separator />}>
                <Stack>
                  <Text
                    fontWeight={500}
                    color={"#1E1E1E"}
                    textTransform={"uppercase"}
                    fontSize={"16px"}
                  >
                    Ingredients
                  </Text>
                  <List.Root ml={3}>
                    <List.Item
                      // _marker={{ fontSize: "24px" }}
                      color={"#575757"}
                      fontSize={"16px"}
                    >
                      Distilled water
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Lavender hydrosol
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Glycerin
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      D-Panthenol
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Willow back extract{" "}
                    </List.Item>
                  </List.Root>
                </Stack>
                <Stack>
                  <Text
                    fontWeight={500}
                    color={"#1E1E1E"}
                    textTransform={"uppercase"}
                    fontSize={"16px"}
                  >
                    Benefits
                  </Text>
                  <List.Root ml={3}>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Provides a natural, gentle alternative to chemical
                      exfoliation.
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Exfoliates and dissolves dead skin cells, unclogs the
                      pores, prevents breakouts, promoting a smoother
                      complexion.
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Helps reduce inflammation and redness
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Clears acne and skin blemishes
                    </List.Item>
                  </List.Root>
                </Stack>
                <Stack>
                  <Text
                    fontWeight={500}
                    color={"#1E1E1E"}
                    textTransform={"uppercase"}
                    fontSize={"16px"}
                  >
                    Direction of usage
                  </Text>
                  <List.Root ml={3}>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Use 2-3 times a week
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Apply on a well cleansed face
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Leave for 10-15 minutes
                    </List.Item>
                    <List.Item color={"#575757"} fontSize={"16px"}>
                      Wash off
                    </List.Item>
                  </List.Root>
                </Stack>
              </Stack>
            </Tabs.Content>
            <Tabs.Content value="reviews">
              {/* VIEW PRODUCT REVIEWS */}
              <Stack spaceY={4}>
                <HStack gap={6}>
                  <Stack
                    bg={"#F4F4F4"}
                    borderRadius={"3xl"}
                    py={4}
                    px={6}
                    spaceY={2}
                    width={"full"}
                    maxWidth={"200px"}
                  >
                    <Stack gap={0} spaceY={0}>
                      <Text
                        fontWeight={700}
                        fontSize={"60px"}
                        color={"#313131"}
                        lineHeight={"65px"}
                      >
                        4.7
                      </Text>
                      <Rating defaultValue={4.5} allowHalf readOnly size="lg" />
                    </Stack>
                    <Text fontWeight={400} fontSize={"14px"} color={"#313131"}>
                      Based on 204 reviews
                    </Text>
                    <Button
                      variant={"outline"}
                      color={"#313131"}
                      borderColor={"#1E1E1E80"}
                      bg={"white"}
                      borderRadius={"full"}
                    >
                      Add review <FiPlus />
                    </Button>
                  </Stack>

                  <Stack
                    width="full"
                    height={""}
                    maxWidth={"470px"}
                    bg={"#F4F4F4"}
                    borderRadius={"3xl"}
                    py={8}
                    px={6}
                    spaceY={2}
                    gap={0}
                  >
                    <HStack gap={6}>
                      <Text flex="none">5 star</Text>
                      <Box
                        flex={1}
                        width={"full"}
                        maxWidth={"300px"}
                        height={"6px"}
                        borderRadius={"8px"}
                        bg={"gold"}
                      />
                      <Text flex="none">120</Text>
                    </HStack>
                    <HStack gap={6}>
                      <Text flex="none">4 star</Text>
                      <Box
                        flex={1}
                        width={"full"}
                        maxWidth={"300px"}
                        height={"6px"}
                        borderRadius={"8px"}
                        bg={"gold"}
                      />
                      <Text flex="none">45</Text>
                    </HStack>
                    <HStack gap={6}>
                      <Text flex="none">3 star</Text>
                      <Box
                        flex={1}
                        width={"full"}
                        maxWidth={"300px"}
                        height={"6px"}
                        borderRadius={"8px"}
                        bg={"gold"}
                      />
                      <Text flex="none">30</Text>
                    </HStack>
                    <HStack gap={6}>
                      <Text flex="none">2 star</Text>
                      <Box
                        flex={1}
                        width={"full"}
                        maxWidth={"300px"}
                        height={"6px"}
                        borderRadius={"8px"}
                        bg={"gold"}
                      />
                      <Text flex="none">9</Text>
                    </HStack>
                    <HStack gap={6}>
                      <Text flex="none">1 star</Text>
                      <Box
                        flex={1}
                        width={"full"}
                        maxWidth={"300px"}
                        height={"6px"}
                        borderRadius={"8px"}
                        bg={"gold"}
                      />
                      <Text flex="none">0</Text>
                    </HStack>
                  </Stack>
                </HStack>

                <Menu.Root positioning={{ placement: "bottom-start" }}>
                  <Menu.Trigger asChild>
                    <Button
                      variant="plain"
                      size="sm"
                      height="36px"
                      fontSize={"14px"}
                      color={"#575757"}
                      py={0}
                      width="fit-content"
                      border={"0.5px solid #5757574D"}
                      focusRing={"none"}
                      borderRadius={"3xl"}
                    >
                      Default Sorting
                      <Icon as={IoIosArrowDown} boxSize={4} color={"#575757"} />
                    </Button>
                  </Menu.Trigger>
                  <Portal>
                    <Menu.Positioner>
                      <Menu.Content>
                        <Menu.Item
                          value={""}
                          cursor={"pointer"}
                          fontSize={"12px"}
                          textTransform={"uppercase"}
                          fontWeight={400}
                          color={"#575757"}
                        >
                          Filters
                        </Menu.Item>
                      </Menu.Content>
                    </Menu.Positioner>
                  </Portal>
                </Menu.Root>

                <ReviewCard
                  reviewer={"Blessing Ayo"}
                  rating={5}
                  comment={
                    "I love it so much, it gives me a perfect skin tone."
                  }
                  date={"January, 4 2025"}
                  reviewImages={["/hero1.webp", "/hero2.webp", "/hero3.webp"]}
                />
                <ReviewCard
                  reviewer={"Blessing Ayo"}
                  rating={4}
                  comment={
                    "Is really what I expected... I will buy more than in bulk so I can have a collection .. highly recommended."
                  }
                  date={"January, 4 2025"}
                />
              </Stack>
            </Tabs.Content>
          </Tabs.Root>
        </Stack>

        {/* PRODUCT DETAILS */}
        <Stack width={"full"} flex={1} spaceY={2}>
          <Stack>
            <Text
              fontWeight={400}
              color={"#686868"}
              textTransform={"uppercase"}
              fontSize={"14px"}
            >
              Lotions
            </Text>
            <Text
              fontWeight={500}
              color={"#1E1E1E"}
              textTransform={"uppercase"}
              fontSize={"20px"}
            >
              SMALL BRIGHTENING MILK GLOWING SOAP
            </Text>
            <HStack gap={4}>
              <Rating defaultValue={4} readOnly size="lg" />

              <Text fontWeight={500} fontSize={"14px"} color={"#575757"}>
                12 Reviews
              </Text>
            </HStack>
          </Stack>

          <Separator color="#000" />
          <Text
            fontWeight={400}
            color={"#1E1E1E"}
            textTransform={"uppercase"}
            fontSize={"14px"}
          >
            Description
          </Text>
          <Text fontWeight={400} color={"#575757"} fontSize={"14px"}>
            Our Brightening Shower Gel, infused with natural extracts and
            powerful ingredients, transforms your shower into a radiant skincare
            ritual. With refreshing Citrus Extract, nourishing Indian
            Gooseberry, and skin-loving Vitamin B3 (Niacinamide).
          </Text>

          <Separator color="#000" />

          <Text fontWeight={700} color={"#1E1E1E"} fontSize={"26px"}>
            ₦14,000
          </Text>

          <HStack gap={4}>
            <IconButton
              onClick={handleDecrement}
              border={"0.5px solid #575757"}
              variant={"outline"}
              borderRadius={"full"}
              size={"xs"}
            >
              <FiMinus />
            </IconButton>
            <Text fontWeight={500} color={"#1E1E1E"} fontSize={"18px"}>
              {value}
            </Text>
            <IconButton
              onClick={handleIncrement}
              border={"0.5px solid #575757"}
              variant={"outline"}
              borderRadius={"full"}
              size={"xs"}
            >
              <GoPlus />
            </IconButton>

            <Text
              fontWeight={600}
              color={"#31A115"}
              textTransform={"uppercase"}
              fontSize={"12px"}
            >
              In stock
            </Text>
          </HStack>
          <Flex gap={4}>
            <Button px={16} py={2} borderRadius={"full"} variant={"outline"}>
              Add to cart
            </Button>
            <Button px={16} py={2} borderRadius={"full"} bg={"primary"}>
              Buy now
            </Button>
          </Flex>
        </Stack>
      </Flex>
    </SectionWrapper>
  );
};

export default ProductDetails;

{
  /* <RatingGroup.Root>
<RatingGroup.HiddenInput />
<RatingGroup.Control>
  {Array.from({ length: 5 }).map((_, index) => (
    <RatingGroup.Item key={index} index={index + 1}>
      <RatingGroup.ItemIndicator />
    </RatingGroup.Item>
  ))}
</RatingGroup.Control>
</RatingGroup.Root> */
}
