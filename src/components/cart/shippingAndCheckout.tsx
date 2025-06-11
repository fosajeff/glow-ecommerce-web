"use client";

import {
  Box,
  Button,
  Checkbox,
  Flex,
  HStack,
  Icon,
  Image,
  Input,
  Link,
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
import {
  DeliveryType,
  ICustomerAddress,
  IDeliveryOption,
  ISelectOptions,
} from "@/utils/types";
import { toaster } from "../ui/toaster";
import { useCart } from "@/features/cart/useCart";
import PaystackPop from "@paystack/inline-js";
import EmptyItem from "../shared/emptyItem";
import { CustomDialog } from "../shared/dialog";
import { getAddressesFn } from "@/features/addresses/addressesApi";
import { CustomInput, CustomTextArea } from "../shared/inputs";
import { countryOptions, stateOptions } from "@/utils/constants";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

type Props = {};

const ShippingAndCheckout = ({}: Props) => {
  const [showAllMethods, setShowAllMethods] = useState(false);
  const [isChangeAddressOpen, setChangeAddressOpen] = useState(false);
  const [selectedShippingMethod, setShippingMethod] =
    useState<IDeliveryOption>();
  const [selectedPaymentMethod, setPaymentMethod] = useState(
    "Debit card - Paystack"
  );

  const [useNewAddress, setNewAddress] = useState(false);

  const queryClient = useQueryClient();
  const { cart, totalItems } = useCart();

  const popup = new PaystackPop();

  // Get addresses
  const { data: addressesData, isLoading: isAddressLoading } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddressesFn,
  });

  const defaultAddress = addressesData?.data?.data?.[0];

  const addressesOptions = addressesData?.data?.data?.map((address) => {
    return {
      label: `${address?.address}, ${address?.city}, ${address?.state} (${address?.postalCode})`,
      value: address?.state,
    };
  });

  const [selectedAddress, setSelectedAddress] =
    useState<ICustomerAddress | null>(defaultAddress || null);
  const [state, setState] = useState(defaultAddress?.state || null);
  const [country, setCountry] = useState(defaultAddress?.country || null);
  // Add this state at the top of your component
  // const [selectedDeliveryType, setSelectedDeliveryType] =
  //   useState<DeliveryType | null>(null);

  useEffect(() => {
    setState(defaultAddress?.state as string);
    setCountry(defaultAddress?.country as string);
    setSelectedAddress(defaultAddress as ICustomerAddress);
  }, [defaultAddress]);

  const handleAddressChange = (value: string) => {
    // Find the selected address from options
    const newAddress = addressesData?.data?.data?.find(
      (addr) => addr.state === value
    );

    if (newAddress) {
      setSelectedAddress(newAddress);
      setState(newAddress.state);
      setCountry(newAddress.country);
      setSelectedDeliveryType(null); // Reset delivery type when address changes
      setShippingMethod(undefined); // Reset shipping method
    }
  };

  // Calculate total price
  const totalPrice = cart?.reduce((sum: any, item: any) => {
    return sum + item?.stock?.price * item?.quantity;
  }, 0);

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

  // Modify your delivery options query to keep the original structure
  const { data: deliveryOptionsData, isLoading: deliveryOptionsLoading } =
    useQuery({
      queryKey: ["delivery-options", state, country],
      queryFn: () => getDeliveryOptionsFn(state as string, country as string),
      enabled: !!state && !!country,
    });

  // Calculate the total amount to be paid
  const sumTotalAmount =
    totalPrice +
    (selectedShippingMethod?.amount || 0) +
    (deliveryOptionsData?.data?.vat || 0);

  // Get the available delivery types (ABC_TERMINAL, STORE_PICKUP, HOME_DELIVERY)
  // const deliveryTypes = deliveryOptionsData?.data?.options
  //   ? Object.keys(deliveryOptionsData.data.options)
  //   : [];

  // // Get the options for the selected delivery type
  // const currentDeliveryOptions = selectedDeliveryType
  //   ? deliveryOptionsData?.data?.options[selectedDeliveryType]
  //   : [];

  const webOrderSaleMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await webOrderSaleFn(data);
      return response; // Return the response to access it in onSuccess
    },
    onSuccess: async (response) => {
      try {
        const accessCode = response?.data?.accessCode;

        if (accessCode) {
          // @ts-ignore
          const popupResponse = await popup.resumeTransaction(accessCode);
          // Handle popup response here
          console.log("Popup response:", popupResponse);
        }

        queryClient.invalidateQueries({ queryKey: ["cart"] });
      } catch (error) {
        console.error("Error in onSuccess:", error);
        toaster.create({
          type: "error",
          title: "Error processing transaction",
        });
      }
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: error?.response?.data?.message || "Transaction failed",
      });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const [selectedDeliveryType, setSelectedDeliveryType] =
    useState<DeliveryType | null>(null);
  const [expandedDeliveryType, setExpandedDeliveryType] =
    useState<DeliveryType | null>(null);

  // Get the available delivery types (ABC_TERMINAL, STORE_PICKUP, HOME_DELIVERY)
  // Safely get delivery types
  const deliveryTypes = deliveryOptionsData?.data?.options
    ? (Object.keys(deliveryOptionsData.data.options) as DeliveryType[]).filter(
        (type): type is DeliveryType =>
          deliveryOptionsData.data?.options?.[type as DeliveryType] !==
          undefined
      )
    : [];

  const toggleDeliveryType = (type: DeliveryType) => {
    // if (expandedDeliveryType === type) {
    //   setExpandedDeliveryType(null);
    // } else {
    setExpandedDeliveryType(type);
    setSelectedDeliveryType(type);

    // Clear selected method if it's not from the new type
    if (
      selectedShippingMethod &&
      !deliveryOptionsData?.data?.options?.[type]?.some(
        (opt) => opt.id === selectedShippingMethod.id
      )
    ) {
      setShippingMethod(undefined);
    }
    // }
  };

  const handleMethodSelect = (method: IDeliveryOption) => {
    setShippingMethod(method);
    setExpandedDeliveryType(method.type as DeliveryType);
  };

  // Helper to safely get options for a type
  const getOptionsForType = (type: DeliveryType): IDeliveryOption[] => {
    return deliveryOptionsData?.data?.options?.[type] || [];
  };

  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Stack
        mt={{ base: "20px", md: "40px" }}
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
                <Skeleton
                  height={"150px"}
                  width={"full"}
                  borderRadius={"3xl"}
                />
              ) : selectedAddress && !useNewAddress ? (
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
                      {defaultAddress === selectedAddress
                        ? "Default Address"
                        : "Selected Address"}
                    </Text>
                    {addressesOptions!?.length > 1 && (
                      <Button
                        borderRadius={"3xl"}
                        px={6}
                        color={"#1E1E1E"}
                        fontWeight={600}
                        variant={"outline"}
                        fontSize={{ base: "12px", sm: "16px" }}
                        onClick={() => setChangeAddressOpen(true)}
                      >
                        Change
                      </Button>
                    )}
                  </HStack>
                  <Flex justify={"space-between"}>
                    <Stack>
                      <HStack gap={6}>
                        <Text
                          fontWeight={500}
                          color={"#1E1E1E"}
                          fontSize={{ base: "14px", sm: "16px" }}
                        >
                          {`${selectedAddress?.customer?.firstName ?? ""} ${
                            selectedAddress?.customer?.lastName ?? ""
                          }`}
                        </Text>
                        <Text
                          fontWeight={400}
                          color={"#575757"}
                          fontSize={{ base: "14px", sm: "16px" }}
                        >
                          {`${selectedAddress?.customer?.phoneNumber ?? ""}`}
                        </Text>
                      </HStack>

                      <Text
                        maxWidth={"313px"}
                        fontWeight={400}
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        {`${selectedAddress?.address ?? ""}, ${
                          selectedAddress?.city ?? ""
                        }, ${selectedAddress?.state ?? ""}, ${
                          selectedAddress?.country ?? ""
                        }, ${selectedAddress?.postalCode ?? ""}`}
                      </Text>
                    </Stack>
                  </Flex>
                  {addressesData?.data?.data?.length! > 0 && (
                    <Button
                      textDecoration={"underline"}
                      p={0}
                      alignSelf={"flex-start"}
                      height={"fit-content"}
                      variant={"plain"}
                      color={"primary"}
                      onClick={() => {
                        setNewAddress(!useNewAddress);
                        setShippingMethod(undefined);
                        setSelectedDeliveryType(null);
                      }}
                    >
                      Use new address
                    </Button>
                  )}
                </Stack>
              ) : (
                // Fallback address selection
                <Stack
                  border={"1px solid #1E1E1E4D"}
                  borderRadius={"3xl"}
                  gap={6}
                  px={{ base: 3, sm: 5 }}
                  py={{ base: 4, sm: 8 }}
                >
                  <Text
                    color={"#1E1E1E"}
                    fontWeight={700}
                    fontSize={{ base: "16px", sm: "20px" }}
                  >
                    Address
                  </Text>
                  <Flex gap={6}>
                    <CustomSelect
                      options={countryOptions}
                      label="Country"
                      placeholder="Select country"
                      searchPlaceholder="Search country..."
                      value={country as string}
                      onChange={(value) => setCountry(value)}
                    />
                    <CustomSelect
                      options={
                        // formik.values.country == "Nigeria"
                        //   ?
                        stateOptions
                        // : [{ label: "Other", value: "other" }]
                      }
                      label="State"
                      placeholder="Select state"
                      searchPlaceholder="Search state..."
                      value={state as string}
                      onChange={(value) => setState(value)}
                    />
                  </Flex>

                  <Flex gap={6}>
                    <CustomInput
                      label="Town / City"
                      inputProps={{
                        placeholder: "Enter town or city",
                      }}
                    />
                    <CustomInput
                      // required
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

                  {addressesData?.data?.data?.length! > 0 && (
                    <Button
                      textDecoration={"underline"}
                      p={0}
                      alignSelf={"flex-start"}
                      height={"fit-content"}
                      variant={"plain"}
                      color={"primary"}
                      onClick={() => {
                        setNewAddress(!useNewAddress);
                        setState(defaultAddress?.state as string);
                        setCountry(defaultAddress?.country as string);
                      }}
                    >
                      Use existing address
                    </Button>
                  )}
                </Stack>
              )}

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

                {/* Delivery Options Radio Group with Store Pickup First */}
                {/* <RadioGroup.Root
                  value={selectedShippingMethod?.id}
                  onValueChange={(selectedValue) => {
                    const method =
                      deliveryOptionsData?.data?.options &&
                      Object.values(deliveryOptionsData.data.options)
                        .flat()
                        .find((m: any) => m.id == selectedValue.value);

                    setShippingMethod(method);
                  }}
                
                  colorPalette={"green"}
                >
                  <Stack separator={<Separator />} spaceY={4} width={"full"}>
                    {deliveryOptionsLoading ? (
                      Array.from(Array(3)).map((_, i) => (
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
                    ) : deliveryOptionsData?.data?.options ? (
                      <Stack
                        separator={<Separator />}
                        spaceY={4}
                        width={"full"}
                      >
                        {deliveryOptionsData.data.options.STORE_PICKUP?.map(
                          (item: any) => (
                            <RadioGroup.Item
                              key={type}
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
                                      fontSize={{ base: "16px", sm: "18px" }}
                                    >
                                      {item?.name ||
                                        item?.type?.split("_").join(" ")}
                                    </Text>
                                    <Text
                                      color={"#575757"}
                                      fontWeight={400}
                                      fontSize={{ base: "12px", sm: "14px" }}
                                    >
                                      {item?.address}
                                    </Text>
                                  </Stack>
                                  <HStack gap="6" justify={"space-between"}>
                                    <Text
                                      color={"#575757"}
                                      fontWeight={400}
                                      fontSize={{ base: "16px", sm: "18px" }}
                                      maxWidth={"560px"}
                                    >
                                      {item?.city}, {item?.state},{" "}
                                      {item?.country}
                                    </Text>
                                    <Text
                                      color={"#575757"}
                                      fontWeight={600}
                                      fontSize={{ base: "16px", sm: "18px" }}
                                    >
                                      ₦{item?.amount?.toLocaleString() || 0}
                                    </Text>
                                  </HStack>
                                </Stack>
                              </RadioGroup.ItemText>
                            </RadioGroup.Item>
                          )
                        )}

                        {Object.entries(deliveryOptionsData.data.options)
                          .filter(([type]) => type !== "STORE_PICKUP")
                          .flatMap(([_, items]) =>
                            items.map((item: any) => (
                              <RadioGroup.Item
                                key={type}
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
                                        fontSize={{ base: "16px", sm: "18px" }}
                                      >
                                        {item?.name ||
                                          item?.type?.split("_").join(" ")}
                                      </Text>
                                      <Text
                                        color={"#575757"}
                                        fontWeight={400}
                                        fontSize={{ base: "12px", sm: "14px" }}
                                      >
                                        {item?.address}
                                      </Text>
                                    </Stack>
                                    <HStack gap="6" justify={"space-between"}>
                                      <Text
                                        color={"#575757"}
                                        fontWeight={400}
                                        fontSize={{ base: "16px", sm: "18px" }}
                                        maxWidth={"560px"}
                                      >
                                        {item?.city}, {item?.state},{" "}
                                        {item?.country}
                                      </Text>
                                      <Text
                                        color={"#575757"}
                                        fontWeight={600}
                                        fontSize={{ base: "16px", sm: "18px" }}
                                      >
                                        ₦{item?.amount?.toLocaleString() || 0}
                                      </Text>
                                    </HStack>
                                  </Stack>
                                </RadioGroup.ItemText>
                              </RadioGroup.Item>
                            ))
                          )
                          .slice(
                            0,
                            showAllMethods
                              ? undefined
                              : Math.max(
                                  0,
                                  5 -
                                    (deliveryOptionsData.data.options
                                      .STORE_PICKUP?.length || 0)
                                )
                          )}

                        {!showAllMethods &&
                          Object.values(deliveryOptionsData.data.options).flat()
                            .length > 5 && (
                            <Link
                              color="primary"
                              onClick={() => setShowAllMethods(true)}
                              alignSelf="flex-end"
                              fontSize="sm"
                              fontWeight="medium"
                              focusRing={"none"}
                              border={"none"}
                            >
                              See all{" "}
                              {
                                Object.values(
                                  deliveryOptionsData.data.options
                                ).flat().length
                              }{" "}
                              options
                            </Link>
                          )}
                      </Stack>
                    ) : (
                      <HStack justify={"center"} width={"full"}>
                        <Text
                          color={"#575757"}
                          fontSize={{ base: "14px", md: "16px" }}
                          textAlign={"center"}
                        >
                          No shipping method available for the current address,
                          Please change address and try again!
                        </Text>
                      </HStack>
                    )}
                  </Stack>
                </RadioGroup.Root> */}
                <Stack separator={<Separator />} spaceY={4} width={"full"}>
                  {deliveryOptionsLoading ? (
                    Array.from(Array(3)).map((_, i) => (
                      <HStack key={i} align={"flex-start"} gap="5">
                        <Skeleton height={5} width={5} borderRadius={"full"} />
                        <Stack flex="1" gap={4}>
                          <Skeleton height="4" width="40%" />
                          <Skeleton height="4" />
                        </Stack>
                      </HStack>
                    ))
                  ) : deliveryOptionsData?.data?.options ? (
                    <Stack width="full" spaceY={4}>
                      {/* Delivery Type Selection */}
                      <RadioGroup.Root
                        value={selectedDeliveryType || ""}
                        onValueChange={(value) => {
                          toggleDeliveryType(value.value as DeliveryType);
                          setIsOpen(true);
                        }}
                        colorPalette="green"
                      >
                        <Stack width="full" spaceY={4}>
                          {deliveryTypes.map((type) => {
                            const options = getOptionsForType(type);
                            const isSelected = selectedDeliveryType === type;
                            const isExpanded = expandedDeliveryType === type;
                            const hasSelectedMethod =
                              selectedShippingMethod &&
                              options.some(
                                (opt) => opt.id === selectedShippingMethod.id
                              );

                            const filteredOptions = options.filter(
                              (opt) =>
                                opt.id ===
                                (selectedShippingMethod &&
                                  selectedShippingMethod.id)
                            );

                            const getOptions = () => {
                              if (isExpanded && isOpen) return options;
                              if (
                                isExpanded &&
                                selectedShippingMethod &&
                                !isOpen
                              )
                                return filteredOptions;
                              return [];
                            };

                            return options.length > 0 ? (
                              <Stack key={type} width="full" spaceY={2}>
                                {/* Delivery Type Radio Button */}
                                <RadioGroup.Item
                                  value={type}
                                  width="full"
                                  alignItems="center"
                                  gap={4}
                                  cursor={"pointer"}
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
                                    cursor={"pointer"}
                                  />
                                  <RadioGroup.ItemText width="full">
                                    <HStack
                                      justify="space-between"
                                      width="full"
                                    >
                                      <Text
                                        color="#575757"
                                        fontWeight={500}
                                        fontSize={{ base: "16px", sm: "16px" }}
                                      >
                                        {type.split("_").join(" ")}
                                      </Text>
                                    </HStack>
                                  </RadioGroup.ItemText>
                                </RadioGroup.Item>

                                {isExpanded && (
                                  <Stack
                                    width="full"
                                    spaceY={2}
                                    bg={"gray.100"}
                                    borderRadius={"2xl"}
                                    pl={4}
                                    pt={isOpen ? 6 : 3}
                                    pr={2}
                                    pb={3}
                                  >
                                    <RadioGroup.Root
                                      value={selectedShippingMethod?.id || ""}
                                      onValueChange={(selectedValue) => {
                                        const method = options.find(
                                          (m) => m.id === selectedValue.value
                                        );
                                        if (method) {
                                          handleMethodSelect(method);
                                          setIsOpen(false);
                                        }
                                      }}
                                      colorPalette="green"
                                    >
                                      <Stack
                                        width="full"
                                        spaceY={2}
                                        maxHeight={"400px"}
                                        overflowY={"auto"}
                                        pr={2}
                                      >
                                        {/* Show all options when expanded, or just the selected one when collapsed */}
                                        {getOptions().map((item) => (
                                          <Box
                                            key={item.id}
                                            as="label"
                                            width="full"
                                            borderWidth="1px"
                                            borderRadius="2xl"
                                            p={4}
                                            cursor={
                                              selectedShippingMethod?.id ===
                                              item.id
                                                ? "default"
                                                : "pointer"
                                            }
                                            _hover={{
                                              // borderColor: "primary",
                                              bg:
                                                selectedShippingMethod?.id ===
                                                item.id
                                                  ? "white"
                                                  : "secondary",
                                            }}
                                            // borderColor={
                                            //   selectedShippingMethod?.id ===
                                            //   item.id
                                            //     ? "primary"
                                            //     : "gray.200"
                                            // }
                                            bg={
                                              selectedShippingMethod?.id ===
                                              item.id
                                                ? "white"
                                                : "white"
                                            }
                                          >
                                            <RadioGroup.Item
                                              value={item.id}
                                              width="full"
                                              display="none" // Hide the default radio UI
                                            >
                                              <RadioGroup.ItemHiddenInput />
                                            </RadioGroup.Item>
                                            <Stack width="full" spaceY={3}>
                                              <Stack
                                                gap="0"
                                                justify="space-between"
                                              >
                                                <HStack
                                                  gap={3}
                                                  justify={"space-between"}
                                                  align={"center"}
                                                  mb={1}
                                                >
                                                  <Text
                                                    color="#575757"
                                                    fontWeight={600}
                                                    fontSize={{
                                                      base: "16px",
                                                      sm: "18px",
                                                    }}
                                                  >
                                                    {item.name ||
                                                      item.type
                                                        ?.split("_")
                                                        .join(" ")}
                                                  </Text>

                                                  {selectedShippingMethod &&
                                                    options?.length > 1 &&
                                                    !isOpen && (
                                                      <Button
                                                        onClick={() => {
                                                          setIsOpen(true);
                                                          setExpandedDeliveryType(
                                                            type
                                                          );
                                                        }}
                                                        textDecoration={
                                                          "underline"
                                                        }
                                                        p={0}
                                                        alignSelf={"flex-end"}
                                                        height={"fit-content"}
                                                        variant={"plain"}
                                                        color={"primary"}
                                                      >
                                                        Change
                                                      </Button>
                                                    )}
                                                </HStack>
                                                <Text
                                                  color="#575757"
                                                  fontWeight={400}
                                                  fontSize={{
                                                    base: "12px",
                                                    sm: "14px",
                                                  }}
                                                >
                                                  {item.address}
                                                </Text>
                                              </Stack>
                                              <HStack
                                                gap="6"
                                                justify="space-between"
                                              >
                                                <Text
                                                  color="#575757"
                                                  fontWeight={400}
                                                  fontSize={{
                                                    base: "16px",
                                                    sm: "16px",
                                                  }}
                                                  maxWidth="560px"
                                                >
                                                  {item.city}, {item.state},{" "}
                                                  {item.country}
                                                </Text>
                                                <Text
                                                  color="#575757"
                                                  fontWeight={600}
                                                  fontSize={{
                                                    base: "16px",
                                                    sm: "18px",
                                                  }}
                                                >
                                                  ₦
                                                  {item.amount?.toLocaleString() ||
                                                    0}
                                                </Text>
                                              </HStack>
                                            </Stack>
                                          </Box>
                                        ))}
                                      </Stack>
                                    </RadioGroup.Root>

                                    {/* Show "Change option" button when an option is selected and list is collapsed */}
                                    {/* {selectedShippingMethod &&
                                      options?.length > 1 && (
                                        <Button
                                          onClick={() => {
                                            setIsOpen(true);
                                            setExpandedDeliveryType(type);
                                          }}
                                          textDecoration={"underline"}
                                          p={0}
                                          alignSelf={"flex-end"}
                                          height={"fit-content"}
                                          variant={"plain"}
                                          color={"primary"}
                                        >
                                          Change option
                                        </Button>
                                      )} */}
                                  </Stack>
                                )}
                              </Stack>
                            ) : null;
                          })}
                        </Stack>
                      </RadioGroup.Root>
                    </Stack>
                  ) : (
                    <HStack justify="center" width="full">
                      <Text
                        color="#575757"
                        fontSize={{ base: "14px", md: "16px" }}
                        textAlign="center"
                      >
                        No shipping method available for the current address,
                        Please change address and try again!
                      </Text>
                    </HStack>
                  )}
                </Stack>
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
                      src={cart?.stock?.images?.[0]}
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
                <Stack
                  gap={0.5}
                  separator={<Box height={"1px"} bg={"gray.50"} />}
                >
                  <HStack justify={"space-between"}>
                    <Text
                      fontWeight={400}
                      color={"#575757"}
                      fontSize={{ base: "12px", sm: "14px" }}
                    >
                      Sub total
                    </Text>
                    <Text
                      fontWeight={600}
                      color={"#1E1E1E"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      ₦{totalPrice?.toLocaleString() || 0}
                    </Text>
                  </HStack>

                  {deliveryOptionsData?.data?.vat && (
                    <HStack justify={"space-between"}>
                      <Text
                        fontWeight={400}
                        color={"#575757"}
                        fontSize={{ base: "12px", sm: "14px" }}
                      >
                        VAT
                      </Text>

                      <Text
                        fontWeight={600}
                        color={"#1E1E1E"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        ₦{deliveryOptionsData?.data?.vat?.toLocaleString()}
                      </Text>
                    </HStack>
                  )}
                  <HStack justify={"space-between"}>
                    <Text
                      fontWeight={400}
                      color={"#575757"}
                      fontSize={{ base: "12px", sm: "14px" }}
                    >
                      {selectedShippingMethod
                        ? "Delivery fee"
                        : "Delivery fees not added yet"}
                    </Text>

                    {selectedShippingMethod && (
                      <Text
                        fontWeight={600}
                        color={"#1E1E1E"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        ₦{selectedShippingMethod?.amount?.toLocaleString()}
                      </Text>
                    )}
                  </HStack>
                  {selectedShippingMethod && (
                    <HStack justify={"space-between"}>
                      <Text
                        fontWeight={600}
                        color={"#575757"}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Total
                      </Text>
                      <Text
                        fontWeight={600}
                        color={"#1E1E1E"}
                        fontSize={{ base: "16px", sm: "18px" }}
                      >
                        ₦{sumTotalAmount?.toLocaleString() || 0}
                      </Text>
                    </HStack>
                  )}
                </Stack>
              </Stack>
            </Stack>
          </Flex>
        ) : (
          <VStack>
            <EmptyItem>Cart empty!</EmptyItem>
          </VStack>
        )}
      </Stack>

      <CustomDialog
        isOpen={isChangeAddressOpen}
        onOpenChange={setChangeAddressOpen}
        title="Change Address"
        size="md"
      >
        <Stack spaceY={4}>
          <CustomSelect
            hideSearch
            options={addressesOptions!}
            label="Address"
            placeholder="Select address"
            searchPlaceholder="Search country..."
            value={selectedAddress?.state || ""}
            onChange={(val) => {
              handleAddressChange(val);
              setChangeAddressOpen(false);
            }}
          />

          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              onClick={() => setChangeAddressOpen(false)}
            >
              Cancel
            </Button>
          </HStack>
        </Stack>
      </CustomDialog>
    </>
  );
};

export default ShippingAndCheckout;
