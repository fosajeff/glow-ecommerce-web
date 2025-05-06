"use client";

import {
  Box,
  Button,
  Flex,
  HStack,
  Image,
  Input,
  RadioGroup,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { CustomInput, CustomTextArea } from "../shared/inputs";
import { CustomSelect } from "../shared/select";

type Props = {
  handleTabChange: (tab: string) => void;
};
const ShippingAndCheckout = ({ handleTabChange }: Props) => {
  const [country, setCountry] = useState("");
  const [selectedShippingMethod, setShippingMethod] = useState("");
  const [selectedPaymentMethod, setPaymentMethod] = useState("");

  const shippingMethod = [
    {
      label: "Store Pickup (Mainland)",
      description: "15, Toyin street, close to Polaris Bank, Ikeja, Lagos.",
      value: "store(mainland)",
      duration: "1 day",
      price: "₦0",
    },
    {
      label: "Store Pickup (Island)",
      description: "1st Floor, Brasas Plaza, opposite Zenith Bank, Lekki.",
      value: "store(island)",
      duration: "1 day",
      price: "₦0",
    },
    {
      label: "DHL",
      description:
        "There may be an extra fee due to increased shipping rates. You will be contacted via email for more details.",
      value: "dhl",
      duration: "3 - 5 days",
      price: "₦5,000",
    },
    {
      label: "GIGM",
      description:
        "There may be an extra fee due to increased shipping rates. You will be contacted via email for more details.",
      value: "gigm",
      duration: "3 - 5 days",
      price: "₦5,000",
    },
  ];

  const paymentMethod = [
    {
      label: "Debit card - Paystack",
      description: "",
      type: "card",
      value: "Debit card - Paystack",
    },
    {
      label: "Debit card - Flutterwave",
      description: "",
      type: "card",
      value: "Debit card - Flutterwave",
    },
    {
      label: "Bank transfer - Paystack",
      description:
        "Please pay the exact fees when using the Bank Transfer option. Do not pay less or more to avoid dispense errors.",
      type: "transfer",
      value: "Bank transfer - Paystack",
    },
    {
      label: "Bank transfer - Flutterwave",
      description:
        "Please pay the exact fees when using the Bank Transfer option. Do not pay less or more to avoid dispense errors.",
      type: "transfer",
      value: "Bank transfer - Flutterwave",
    },
  ];

  return (
    <Stack
      mt={{ base: "-20px", md: "40px" }}
      mb={"40px"}
      spaceY={0}
      width={"full"}
    >
      <Flex
        width={"full"}
        gap={{ base: 6, sm: 8, md: 6, lg: 10 }}
        direction={{ base: "column", md: "column", lg: "row" }}
        align={"flex-start"}
      >
        <Stack width={"full"} spaceY={4}>
          {/* Billing details */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={6}
            p={5}
          >
            <Text
              color={"#1E1E1E"}
              fontWeight={700}
              fontSize={{ base: "18px", sm: "20px" }}
            >
              Billing details
            </Text>

            <CustomInput
              label="First Name"
              inputProps={{
                placeholder: "Enter first name",
              }}
            />
            <CustomInput
              label="Last Name"
              inputProps={{
                placeholder: "Enter last name",
              }}
            />
            <CustomInput
              label="IG Handle"
              inputProps={{
                placeholder: "Enter instagram handle",
              }}
            />
            <CustomInput
              label="Email"
              inputProps={{
                type: "email",
                placeholder: "Enter email address",
              }}
            />
            <CustomInput
              label="Phone"
              inputProps={{
                type: "tel",
                placeholder: "080xxxxxxxx",
              }}
            />

            <Flex direction={{ base: "column", md: "row" }} gap={6}>
              <CustomSelect
                options={[
                  { value: "1", label: "Nigeria" },
                  { value: "2", label: "Ghana" },
                  { value: "3", label: "South Africa" },
                ]}
                label="Country"
                placeholder="Select country"
                searchPlaceholder="Search country..."
                value={country}
                onChange={(value) => setCountry(value)}
              />
              <CustomSelect
                options={[
                  { value: "1", label: "Lagos" },
                  { value: "2", label: "Accra" },
                  { value: "3", label: "Dublin" },
                ]}
                label="State"
                placeholder="Select state"
                searchPlaceholder="Search state..."
                value={country}
                onChange={(value) => setCountry(value)}
              />
            </Flex>

            <Flex direction={{ base: "column", md: "row" }} gap={6}>
              <CustomInput
                label="Town / City"
                inputProps={{
                  placeholder: "Enter town or city",
                }}
              />
              <CustomInput
                label="ZIP Code"
                inputProps={{
                  placeholder: "Enter ZIP code",
                }}
              />
            </Flex>
            <CustomTextArea
              label="Street Address"
              textAreaProps={{
                placeholder: "Enter detailed address",
                height: "100px",
              }}
            />
          </Stack>

          {/* Shipping method */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={6}
            p={5}
          >
            <Text
              color={"#1E1E1E"}
              fontWeight={700}
              fontSize={{ base: "18px", sm: "20px" }}
            >
              Shipping method
            </Text>

            <RadioGroup.Root
              value={selectedShippingMethod}
              onValueChange={(e) => setShippingMethod(e.value)}
              colorPalette={"green"}
            >
              <Stack separator={<Separator />} spaceY={4} width={"full"}>
                {shippingMethod.map((item) => (
                  <RadioGroup.Item
                    key={item.value}
                    value={item.value}
                    width={"full"}
                    alignItems={"flex-start"}
                    gap={4}
                  >
                    <RadioGroup.ItemHiddenInput />
                    <RadioGroup.ItemIndicator
                      borderColor={{
                        base: "#5757574D",
                        _checked: "transparent",
                      }}
                      _checked={{
                        bg: "primary",
                        borderColor: "primary",
                        color: "white",
                      }}
                    />
                    <RadioGroup.ItemText width={"full"}>
                      <Stack width={"full"} spaceY={4}>
                        <HStack gap="6" justify={"space-between"}>
                          <Text
                            color={"#575757"}
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            {item.label}
                          </Text>
                          <Text
                            color={"#575757"}
                            fontWeight={400}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            {item.duration}
                          </Text>
                        </HStack>
                        <HStack gap="6" justify={"space-between"}>
                          <Text
                            color={"#575757"}
                            fontWeight={400}
                            fontSize={{ base: "14px", sm: "16px" }}
                            maxWidth={"560px"}
                          >
                            {item.description}
                          </Text>
                          <Text
                            color={"#575757"}
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            {item.price}
                          </Text>
                        </HStack>
                      </Stack>
                    </RadioGroup.ItemText>
                  </RadioGroup.Item>
                ))}
              </Stack>
            </RadioGroup.Root>
          </Stack>

          {/* Payment method */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={6}
            p={5}
          >
            <Text
              color={"#1E1E1E"}
              fontWeight={700}
              fontSize={{ base: "18px", sm: "20px" }}
            >
              Payment method
            </Text>

            <RadioGroup.Root
              value={selectedPaymentMethod}
              onValueChange={(e) => setPaymentMethod(e.value)}
              colorPalette={"green"}
            >
              <Stack separator={<Separator />} spaceY={4} width={"full"}>
                {paymentMethod.map((item) => (
                  <RadioGroup.Item
                    key={item.value}
                    value={item.value}
                    width={"full"}
                    alignItems={"flex-start"}
                    gap={4}
                  >
                    <RadioGroup.ItemHiddenInput />
                    <RadioGroup.ItemIndicator
                      borderColor={{
                        base: "#5757574D",
                        _checked: "transparent",
                      }}
                      _checked={{
                        bg: "primary",
                        borderColor: "primary",
                        color: "white",
                      }}
                    />
                    <RadioGroup.ItemText width={"full"}>
                      <Stack width={"full"} spaceY={4}>
                        <Text
                          color={"#575757"}
                          fontWeight={600}
                          fontSize={{ base: "14px", sm: "16px" }}
                        >
                          {item.label}
                        </Text>

                        {item.type === "card" ? (
                          <HStack gap={8}>
                            <Image
                              src="/master.svg"
                              width={"89px"}
                              height={"16px"}
                            />
                            <Image
                              src="/visa.svg"
                              width={"47px"}
                              height={"16px"}
                            />
                            <Image
                              src="/verve.svg"
                              width={"46px"}
                              height={"16px"}
                            />
                          </HStack>
                        ) : (
                          <Text
                            color={"#575757"}
                            fontWeight={400}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            {item.description}
                          </Text>
                        )}
                      </Stack>
                    </RadioGroup.ItemText>
                  </RadioGroup.Item>
                ))}
              </Stack>
            </RadioGroup.Root>
          </Stack>

          {/* Place order */}
          <Button
            borderRadius={"20px"}
            color={"white"}
            bg={"primary"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            onClick={() => handleTabChange("Order")}
          >
            Place order
          </Button>
        </Stack>

        {/* Summary */}
        <Stack
          border={"1px solid #1E1E1E4D"}
          borderRadius={"3xl"}
          gap={4}
          p={5}
          minWidth={{ base: "full", lg: "444px" }}
        >
          <Stack separator={<Separator />} spaceY={3}>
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
                >
                  Hot Choco Set
                </Text>

                <HStack gap={6}>
                  <Text
                    color={"#1E1E1E"}
                    fontWeight={600}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    {" "}
                    ₦50,000
                  </Text>
                  <Text
                    color={"#575757"}
                    fontWeight={500}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    x 3
                  </Text>
                </HStack>
              </Stack>
            </Flex>
          </Stack>

          <Stack spaceY={2}>
            <Box mt={2} width={"full"} height={"1px"} bg={"#1E1E1E4D"} />
            <HStack justify={"space-between"}>
              <Input
                type="text"
                placeholder="Coupon code"
                width={"full"}
                height={{ base: "40px", sm: "40px", md: "44px" }}
                borderRadius={"20px"}
                focusRingColor={"primary"}
                borderColor={"#5757574D"}
                _placeholder={{
                  color: "#9A9A9A",
                  fontSize: "14px",
                }}
              />

              <Button
                border={"1px solid #3A6E3D4D"}
                color={"primary"}
                borderRadius={"20px"}
                bg={"secondary"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
              >
                Apply
              </Button>
            </HStack>
          </Stack>

          <Stack spaceY={1}>
            <Text
              color={"#1E1E1E"}
              fontWeight={700}
              fontSize={{ base: "14px", sm: "18px" }}
            >
              Summary
            </Text>
            <HStack justify={"space-between"}>
              <Text
                fontWeight={400}
                color={"#575757"}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Sub total
              </Text>
              <Text
                fontWeight={600}
                color={"#1E1E1E"}
                fontSize={{ base: "16px", sm: "18px" }}
              >
                ₦78,000.00
              </Text>
            </HStack>
            <Text
              fontWeight={400}
              color={"#575757"}
              fontSize={{ base: "14px", sm: "16px" }}
            >
              Delivery fees not added yet
            </Text>
          </Stack>
        </Stack>
      </Flex>
    </Stack>
  );
};

export default ShippingAndCheckout;
