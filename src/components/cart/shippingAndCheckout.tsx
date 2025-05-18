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
  Skeleton,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { CustomSelect } from "../shared/select";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getDeliveryOptionsFn, webOrderSaleFn } from "@/features/cart/cartApi";
import { ICustomerAddress, IDeliveryOption } from "@/utils/types";
import { toaster } from "../ui/toaster";
import { useCart } from "@/features/cart/useCart";
import PaystackPop from "@paystack/inline-js";

type Props = {
  handleTabChange: (tab: string) => void;
  defaultAddress: ICustomerAddress;
  isAddressLoading: boolean;
};

const ShippingAndCheckout = ({
  handleTabChange,
  defaultAddress,
  isAddressLoading,
}: Props) => {
  const [state, setState] = useState(defaultAddress?.state);
  const [selectedShippingMethod, setShippingMethod] =
    useState<IDeliveryOption>();
  const [selectedPaymentMethod, setPaymentMethod] = useState(
    "Debit card - Paystack"
  );
  const queryClient = useQueryClient();
  const { cart, totalItems } = useCart();

  const popup = new PaystackPop();

  useEffect(() => {
    setState(defaultAddress?.state);
  }, [defaultAddress]);

  // useEffect(() => {
  //   console.log("Status", popup.status);
  // }, [popup.status]);

  // useEffect(() => {
  //   console.log("Resume", popup.resumeTransaction);
  // }, [popup.resumeTransaction]);

  // Calculate total price
  const totalPrice = cart?.reduce((sum: any, item: any) => {
    return sum + item?.stock?.price * item?.quantity;
  }, 0);

  const subtotal =
    totalPrice +
    (selectedShippingMethod?.amount || 0) +
    (selectedShippingMethod?.vat || 0);

  const paymentMethod = [
    {
      label: "Debit card - Paystack",
      description: "",
      type: "card",
      value: "Debit card - Paystack",
    },
    // {
    //   label: "Debit card - Flutterwave",
    //   description: "",
    //   type: "card",
    //   value: "Debit card - Flutterwave",
    // },
    // {
    //   label: "Bank transfer - Paystack",
    //   description:
    //     "Please pay the exact fees when using the Bank Transfer option. Do not pay less or more to avoid dispense errors.",
    //   type: "transfer",
    //   value: "Bank transfer - Paystack",
    // },
    // {
    //   label: "Bank transfer - Flutterwave",
    //   description:
    //     "Please pay the exact fees when using the Bank Transfer option. Do not pay less or more to avoid dispense errors.",
    //   type: "transfer",
    //   value: "Bank transfer - Flutterwave",
    // },
  ];

  const { data: deliveryOptionsData, isLoading: deliveryOptionsLoading } =
    useQuery({
      queryKey: ["delivery-options", state],
      queryFn: () => getDeliveryOptionsFn(state as string),
      enabled: !!state,
      select: (data) => {
        // Transform the new API response to match the expected structure
        const options = data?.data?.options || {};
        return {
          ...data,
          data: Object.values(options).flat(), // Flatten all delivery options into one array
        };
      },
    });

  console.log("xxxxxxxxx", deliveryOptionsData);

  const webOrderSaleMutation = useMutation({
    mutationFn: (data: any) => webOrderSaleFn(data),
    onSuccess: (response) => {
      const accessCode = response?.data?.accessCode;
      const paymentLink = response?.data?.paymentLink;

      if (paymentLink) {
        window.open(paymentLink, "_blank");
      }

      // @ts-ignore
      // popup.resumeTransaction(accessCode);

      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: error?.response?.data?.message,
      });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  return (
    <Stack
      mt={{ base: "-20px", md: "40px" }}
      mb={"40px"}
      spaceY={0}
      width={"full"}
    >
      {totalItems > 0 ? (
        <Flex
          width={"full"}
          gap={{ base: 6, sm: 8, md: 6, lg: 10 }}
          direction={{ base: "column", md: "column", lg: "row" }}
          align={"flex-start"}
        >
          <Stack width={"full"} spaceY={4}>
            {/* Billing details */}

            {isAddressLoading ? (
              <Skeleton height={"150px"} width={"full"} borderRadius={"3xl"} />
            ) : defaultAddress ? (
              <Stack
                border={"1px solid #1E1E1E4D"}
                borderRadius={"3xl"}
                gap={6}
                px={{ base: 3, sm: 5 }}
                py={{ base: 4, sm: 8 }}
              >
                <HStack justify={"space-between"}>
                  <Text
                    color={"#1E1E1E"}
                    fontWeight={700}
                    fontSize={{ base: "16px", sm: "20px" }}
                  >
                    Default Address
                  </Text>
                </HStack>
                <Flex justify={"space-between"}>
                  <Stack>
                    <HStack gap={6}>
                      <Text
                        fontWeight={500}
                        color={"#1E1E1E"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        {`${defaultAddress?.customer?.firstName ?? ""} ${
                          defaultAddress?.customer?.lastName ?? ""
                        }`}
                      </Text>
                      <Text
                        fontWeight={400}
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        {`${defaultAddress?.customer?.phoneNumber ?? ""}`}
                      </Text>
                    </HStack>

                    <Text
                      maxWidth={"313px"}
                      fontWeight={400}
                      color={"#575757"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {`${defaultAddress?.address ?? ""}, ${
                        defaultAddress?.city ?? ""
                      }, ${defaultAddress?.state ?? ""}, ${
                        defaultAddress?.country ?? ""
                      }, ${defaultAddress?.postalCode ?? ""}`}
                    </Text>
                  </Stack>
                </Flex>
              </Stack>
            ) : (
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

                <CustomSelect
                  required
                  options={[
                    { value: "lagos", label: "Lagos" },
                    { value: "accra", label: "Accra" },
                    { value: "benin", label: "Benin" },
                  ]}
                  label="State"
                  placeholder="Select state"
                  searchPlaceholder="Search state..."
                  value={state}
                  onChange={(value) => setState(value)}
                />
              </Stack>
            )}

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
                value={selectedShippingMethod?.id}
                onValueChange={(selectedValue) => {
                  const method = deliveryOptionsData?.data?.find(
                    (m) => m.id === selectedValue.value
                  );
                  setShippingMethod(method);
                }}
                colorPalette={"green"}
              >
                <Stack separator={<Separator />} spaceY={4} width={"full"}>
                  {deliveryOptionsLoading
                    ? Array.from(Array(3)).map((_, i) => (
                        <HStack key={i} align={"flex-start"} gap="5">
                          <Skeleton
                            height={5}
                            width={5}
                            borderRadius={"full"}
                          />
                          <Stack flex="1" gap={4}>
                            <Skeleton height="4" width="40%" />
                            <Skeleton height="4" />
                          </Stack>
                        </HStack>
                      ))
                    : deliveryOptionsData?.data?.map((item) => (
                        <RadioGroup.Item
                          key={item?.id}
                          value={item.id}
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
                              <Stack gap="0" justify={"space-between"}>
                                <Text
                                  color={"#575757"}
                                  fontWeight={600}
                                  fontSize={{ base: "14px", sm: "16px" }}
                                >
                                  {item?.type?.split("_").join(" ")}
                                </Text>
                                <Text
                                  color={"#575757"}
                                  fontWeight={400}
                                  fontSize={{ base: "10px", sm: "12px" }}
                                >
                                  {item?.name}
                                </Text>
                              </Stack>
                              <HStack gap="6" justify={"space-between"}>
                                <Text
                                  color={"#575757"}
                                  fontWeight={400}
                                  fontSize={{ base: "14px", sm: "16px" }}
                                  maxWidth={"560px"}
                                >
                                  {item?.address}
                                </Text>
                                <Text
                                  color={"#575757"}
                                  fontWeight={600}
                                  fontSize={{ base: "14px", sm: "16px" }}
                                >
                                  ₦{item?.amount?.toLocaleString() || 0}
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
              disabled={!(selectedShippingMethod && state)}
              loadingText={"Processing order..."}
              loading={webOrderSaleMutation.isPending}
              onClick={() =>
                webOrderSaleMutation.mutate({
                  shippingAddressId: selectedShippingMethod?.id,
                  deliveryType: selectedShippingMethod?.type,
                })
              }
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
              {cart?.map((cart: any) => (
                <Flex gap={4} key={cart?.id}>
                  <Image
                    src={cart?.stock?.images[0]}
                    alt={cart?.stockName}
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
                      {cart?.stockName}
                    </Text>

                    <HStack gap={6}>
                      <Text
                        color={"#1E1E1E"}
                        fontWeight={600}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        {" "}
                        ₦{cart?.stock?.price?.toLocaleString()}
                      </Text>
                      <Text
                        color={"#575757"}
                        fontWeight={500}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        x {cart?.quantity}
                      </Text>
                    </HStack>
                  </Stack>
                </Flex>
              ))}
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
                  ₦{subtotal?.toLocaleString() || totalPrice}
                </Text>
              </HStack>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  {selectedShippingMethod
                    ? "Delivery fee"
                    : "Delivery fees not added yet"}
                </Text>

                {selectedShippingMethod && (
                  <Text
                    fontWeight={600}
                    color={"#1E1E1E"}
                    fontSize={{ base: "16px", sm: "18px" }}
                  >
                    ₦{selectedShippingMethod?.amount?.toLocaleString()}
                  </Text>
                )}
              </HStack>
              {selectedShippingMethod && (
                <HStack justify={"space-between"}>
                  <Text
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    VAT
                  </Text>

                  <Text
                    fontWeight={600}
                    color={"#1E1E1E"}
                    fontSize={{ base: "16px", sm: "18px" }}
                  >
                    ₦{selectedShippingMethod?.vat?.toLocaleString()}
                  </Text>
                </HStack>
              )}
            </Stack>
          </Stack>
        </Flex>
      ) : (
        <VStack>
          <Text>Cart empty!</Text>
        </VStack>
      )}
    </Stack>
  );
};

export default ShippingAndCheckout;
