"use client";

import AccountMenu from "@/components/account/menu";
import { CustomDialog } from "@/components/shared/dialog";
import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import Rating from "@/components/shared/rating";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Button,
  Flex,
  HStack,
  Image,
  Separator,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { HiOutlinePlus } from "react-icons/hi";

type Props = {
  orderId: string;
};

const OrderDetailsSection = ({ orderId }: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <SectionWrapper bg="white">
      <Flex
        gap={{ base: 6, sm: 8, md: 6, lg: 14, "2xl": 44 }}
        direction={{ base: "column", sm: "column", md: "row" }}
        width={"full"}
        py={8}
        align={"flex-start"}
      >
        <AccountMenu />
        <Stack width={"full"} spaceY={4}>
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={4}
            p={{ base: 3, sm: 5 }}
          >
            <Flex align={"flex-start"} justify={"space-between"}>
              <Stack gap={0} spaceY={{ base: 2, sm: 0 }}>
                <Text
                  color={"#575757"}
                  fontWeight={700}
                  fontSize={{ base: "12px", sm: "16px" }}
                >
                  Order ID: <Text as={"span"}>{orderId}</Text>
                </Text>
                <HStack gap={8}>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "12px", sm: "14px" }}
                  >
                    Placed on: Jan 27, 2025
                  </Text>

                  <Tag.Root
                    size="sm"
                    colorPalette={"green"}
                    py={1}
                    px={3}
                    borderRadius={"2xl"}
                  >
                    <Tag.Label>Completed</Tag.Label>
                  </Tag.Root>
                </HStack>
              </Stack>
              <Button
                borderRadius={"20px"}
                color={"white"}
                bg={"primary"}
                fontWeight={500}
                onClick={() => setIsDialogOpen(true)}
                fontSize={{ base: "12px", sm: "14px" }}
                height={"auto"}
                py={{ base: 1, sm: 2 }}
              >
                Write Review
              </Button>
            </Flex>
            <Separator />
            <Stack gap={6}>
              <Flex gap={4}>
                <Image
                  src={"/product1.webp"}
                  width={"62px"}
                  height={"60px"}
                  borderRadius={"10px"}
                />
                <Stack width={"full"} spaceY={0}>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                    lineHeight={{ base: "16px", sm: "24px" }}
                  >
                    Small Brightening Milk Glowing Soap
                  </Text>

                  <HStack gap={6}>
                    <Text
                      color={"#1E1E1E"}
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {" "}
                      ₦14,000
                    </Text>
                    <Text
                      color={"#575757"}
                      fontWeight={500}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      x 2
                    </Text>
                  </HStack>
                </Stack>
              </Flex>
              <Flex gap={4}>
                <Image
                  src={"/product2.webp"}
                  width={"62px"}
                  height={"60px"}
                  borderRadius={"10px"}
                />
                <Stack width={"full"} spaceY={0}>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                    lineHeight={{ base: "16px", sm: "24px" }}
                  >
                    Small Brightening Milk Glowing Soap
                  </Text>

                  <HStack gap={6}>
                    <Text
                      color={"#1E1E1E"}
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {" "}
                      ₦14,000
                    </Text>
                    <Text
                      color={"#575757"}
                      fontWeight={500}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      x 2
                    </Text>
                  </HStack>
                </Stack>
              </Flex>
              <Flex gap={4}>
                <Image
                  src={"/product2.webp"}
                  width={"62px"}
                  height={"60px"}
                  borderRadius={"10px"}
                />
                <Stack width={"full"} spaceY={0}>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                    lineHeight={{ base: "16px", sm: "24px" }}
                  >
                    Small Brightening Milk Glowing Soap
                  </Text>

                  <HStack gap={6}>
                    <Text
                      color={"#1E1E1E"}
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {" "}
                      ₦14,000
                    </Text>
                    <Text
                      color={"#575757"}
                      fontWeight={500}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      x 2
                    </Text>
                  </HStack>
                </Stack>
              </Flex>
            </Stack>
          </Stack>

          {/* Payment method */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={4}
            p={{ base: 3, sm: 5 }}
          >
            <Stack gap={0} spaceY={0}>
              <Text
                color={"#575757"}
                fontWeight={700}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Payment Method
              </Text>
              <Text
                color={"#575757"}
                fontWeight={400}
                fontSize={{ base: "14px", sm: "14px" }}
              >
                Debit card - Paystack
              </Text>
            </Stack>

            <Separator />
            <Stack gap={4} maxWidth={"207px"}>
              <HStack>
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Items Total:
                </Text>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={500}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  ₦96,000.59
                </Text>
              </HStack>
              <HStack>
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Delivery Fees:
                </Text>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={500}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  ₦96,000.59
                </Text>
              </HStack>
              <HStack>
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Discount:
                </Text>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={500}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  ₦96,000.59
                </Text>
              </HStack>
              <Separator />
              <HStack>
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Total:
                </Text>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={500}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  ₦96,000.59
                </Text>
              </HStack>
            </Stack>
          </Stack>

          {/* Delivery Option */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={4}
            p={{ base: 3, sm: 5 }}
          >
            <Stack gap={0} spaceY={0}>
              <Text
                color={"#575757"}
                fontWeight={700}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Delivery Option
              </Text>
              <Text
                color={"#575757"}
                fontWeight={400}
                fontSize={{ base: "14px", sm: "14px" }}
              >
                Door Delivery
              </Text>
            </Stack>

            <Separator />
            <Stack gap={4} maxWidth={"310px"}>
              <HStack>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Shipped to
                </Text>
                -
                <Text
                  color={"#1e1e1e"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Abimbola Bajorin
                </Text>
              </HStack>
              <Text
                color={"#575757"}
                fontWeight={400}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Lekki gardens horizon 2, meadow hall way Eti Osa, Lagos state,
                Nigeria, 105102.
              </Text>
            </Stack>
          </Stack>
        </Stack>
      </Flex>

      {/* REVIEW CARD */}
      <CustomDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Reviews"
        scrollBehavior="outside"
        size="lg"
        footer={
          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              color={"white"}
              bg={"primary"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              border={"1px solid #1E1E1E4D"}
              // onClick={() => setIsSuccessful(true)}
            >
              Submit
            </Button>
          </HStack>
        }
      >
        <Stack spaceY={4}>
          <Stack>
            <Text>Rating</Text>
            <Rating size={"lg"} />
          </Stack>

          <CustomTextArea
            textAreaProps={{
              placeholder: "Enter your review",
              height: "200px",
            }}
          />
          <CustomInput
            inputProps={{
              placeholder: "Enter your name",
            }}
          />
          <CustomInput
            inputProps={{
              type: "email",
              placeholder: "Enter your email address",
            }}
          />

          <Stack>
            <Text color={"#575757"} fontSize={"14px"}>
              Add photos or video to your review
            </Text>
            <Flex>
              <Button
                width={"80px"}
                height={"80px"}
                borderRadius={"2xl"}
                bg={"secondary"}
                color={"primary"}
              >
                <HiOutlinePlus size={"150px"} />
              </Button>
            </Flex>
          </Stack>
        </Stack>
      </CustomDialog>
    </SectionWrapper>
  );
};

export default OrderDetailsSection;
