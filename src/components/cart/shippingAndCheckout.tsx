"use client";

import {
  createAddressFn,
  getAddressesFn,
} from "@/features/addresses/addressesApi";
import { useAuth } from "@/features/auth/useAuth";
import {
  getDeliveryOptionsFn,
  getGuestDeliveryOptionsFn,
  webOrderSaleFn,
} from "@/features/cart/cartApi";
import { useCart } from "@/features/cart/useCart";
import { useCartRecalculate } from "@/features/cart/useCartRecalculate";
import useActiveDiscount from "@/features/discount/useActiveDiscount";
import { uploadFileToBackend } from "@/features/others/uploadFile";
import { useCountries } from "@/features/others/useCountries";
import { useCurrency } from "@/providers/CurrencyProvider";
import { stateOptions } from "@/utils/constants";
import {
  DeliveryType,
  GuestCustomer,
  ICustomerAddress,
  IDeliveryOption,
} from "@/utils/types";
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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import { TbReload } from "react-icons/tb";
import * as Yup from "yup";
import { CustomDialog } from "../shared/dialog";
import DisclaimerModal from "../shared/disclaimerModal";
import EmptyItem from "../shared/emptyItem";
import { CustomInput, CustomTextArea } from "../shared/inputs";
import PriceDisplay from "../shared/PriceDisplay";
import { CustomSelect } from "../shared/select";
import { toaster } from "../ui/toaster";
import CheckoutSummary from "./CheckoutSummary";

type Props = {};

interface IAddress {
  country: string;
  state: string;
  city: string;
  address: string;
  postalCode: string | null;
}

const ShippingAndCheckout = ({}: Props) => {
  const [isChangeAddressOpen, setChangeAddressOpen] = useState(false);
  const [selectedShippingMethod, setShippingMethod] =
    useState<IDeliveryOption>();
  const [selectedPaymentMethod, setPaymentMethod] = useState("PAYSTACK");
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isUploadingReceipt, setIsUploadingReceipt] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [useNewAddress, setNewAddress] = useState(false);

  const queryClient = useQueryClient();
  const { cart, totalItems } = useCart();
  const { isAuthenticated } = useAuth();
  const { formatPrice, baseCurrency } = useCurrency();
  const { countryOptions, isLoading: isCountriesLoading } = useCountries();

  // Guest checkout state
  const [isGuestMode, setIsGuestMode] = useState(!isAuthenticated);
  const [guestInfo, setGuestInfo] = useState<GuestCustomer | null>(null);
  const [guestCheckoutStep, setGuestCheckoutStep] = useState<
    "info" | "shipping" | "payment"
  >("info");

  // Get addresses
  const { data: addressesData, isLoading: isAddressLoading } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddressesFn,
  });

  const activeDiscountContext = useActiveDiscount();

  const [mockFetchDeliveryFee, setMockFetchDeliveryFee] = useState(false);
  const { data: cartTotals, isLoading: isCartLoading } = useCartRecalculate();
  const subtotal = cartTotals?.data?.subtotal || 0;
  const vat = cartTotals?.data?.vat || 0;
  const discountAmount = cartTotals?.data?.discountAmount || 0;
  const total = cartTotals?.data?.total || 0;
  const totalWeight = cartTotals?.data?.totalWeight || 0;

  const defaultAddress =
    addressesData?.data?.data?.find((address) => address.default) ||
    addressesData?.data?.data?.[0];

  const addressesOptions = addressesData?.data?.data?.map((address) => {
    return {
      label: `${address?.address}, ${address?.city}, ${address?.state} (${address?.postalCode})`,
      value: address?.id,
    };
  });

  const [selectedAddress, setSelectedAddress] =
    useState<ICustomerAddress | null>(defaultAddress || null);
  const [state, setState] = useState(defaultAddress?.state || null);
  const [country, setCountry] = useState(defaultAddress?.country || null);

  useEffect(() => {
    setState(defaultAddress?.state as string);
    setCountry(defaultAddress?.country as string);
    setSelectedAddress(defaultAddress as ICustomerAddress);
  }, [defaultAddress]);

  // Handle authentication state changes
  useEffect(() => {
    setIsGuestMode(!isAuthenticated);
    if (isAuthenticated) {
      setGuestCheckoutStep("shipping");
    } else {
      setGuestCheckoutStep("info");
    }
  }, [isAuthenticated]);

  // Automatically select payment method based on currency
  useEffect(() => {
    if (baseCurrency === "USD") {
      setPaymentMethod("PAYSTACK_USD");
    } else {
      setPaymentMethod("PAYSTACK");
    }
  }, [baseCurrency]);

  // Clear delivery selections when currency changes to USD (only HOME_DELIVERY allowed)
  useEffect(() => {
    if (
      baseCurrency === "USD" &&
      selectedShippingMethod &&
      selectedShippingMethod.type !== "HOME_DELIVERY"
    ) {
      setShippingMethod(undefined);
      setSelectedDeliveryType(null);
      setExpandedDeliveryType(null);
    }
  }, [baseCurrency, selectedShippingMethod]);

  // Update state and country for guest checkout
  useEffect(() => {
    if (guestInfo && !isAuthenticated) {
      setState(guestInfo.state);
      setCountry(guestInfo.country);
      setGuestCheckoutStep("shipping");
    }
  }, [guestInfo, isAuthenticated]);

  useEffect(() => {
    if (mockFetchDeliveryFee) {
      const timeout = setTimeout(() => {
        setMockFetchDeliveryFee(false);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [mockFetchDeliveryFee]);

  const handleAddressChange = (value: string) => {
    // Find the selected address from options

    const newAddress = addressesData?.data?.data?.find(
      (addr) => addr.id === value,
    );

    if (newAddress) {
      setSelectedAddress(newAddress);
      setState(newAddress.state);
      setCountry(newAddress.country);
      setSelectedDeliveryType(null); // Reset delivery type when address changes
      setShippingMethod(undefined); // Reset shipping method
    }
  };

  const schema = Yup.object().shape({
    country: Yup.string().required("Country is required"),
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
    address: Yup.string().required("Address is required"),
    postalCode: Yup.string()
      .when("country", {
        is: "Nigeria",
        then: (schema) => schema.notRequired(),
      })
      .when("country", {
        is: (country: string) => country && country !== "Nigeria",
        then: (schema) => schema.required("Postal code is required"),
      }),
  });

  const formik = useFormik<IAddress>({
    initialValues: {
      country: country as string,
      state: state as string,
      city: "",
      address: "",
      postalCode: null,
    },
    enableReinitialize: true,
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IAddress) => {
      addAddressMutation.mutate(values);
    },
  });

  // Handle receipt file selection
  const handleReceiptFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type (images and PDFs)
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
        "application/pdf",
      ];
      if (!allowedTypes.includes(file.type)) {
        toaster.create({
          type: "error",
          title: "Invalid file type",
          description: "Please select an image file (JPEG, PNG, WebP) or PDF",
        });
        return;
      }

      // Validate file size (1MB limit)
      const maxSize = 1024 * 1024; // 1MB
      if (file.size > maxSize) {
        toaster.create({
          type: "error",
          title: "File too large",
          description: "Please select a file smaller than 1MB",
        });
        return;
      }

      setReceiptFile(file);
    }
  };

  // Handle file input click
  const handleFileInputClick = () => {
    fileInputRef.current?.click();
  };

  // Handle receipt removal
  const handleRemoveReceipt = () => {
    setReceiptFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const [internationalState, setInternationalState] = useState(
    formik.values.state,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      formik.setFieldValue("state", internationalState);
    }, 500);
    return () => clearTimeout(timer);
  }, [internationalState]);

  const addAddressMutation = useMutation({
    mutationFn: (data: IAddress) => createAddressFn(data),
    onSuccess: (response) => {
      if (response) {
        queryClient.setQueryData(["addresses"], (old: any) => {
          return {
            ...old,
            data: {
              ...old.data,
              data: [...old.data.data, response.data],
            },
          };
        });
        console.log("response", response);
        setSelectedAddress(response?.data);
        setState(response?.data?.state);
        setCountry(response?.data?.country);
        setSelectedDeliveryType(null);
        setShippingMethod(undefined);

        toaster.create({
          type: "success",
          title: "Address saved successfully",
        });
        setNewAddress(false);
        formik.resetForm();
      }
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Address failed",
        description: error?.response?.data?.message,
      });
    },
  });

  // Calculate total price
  // const totalPrice = cart?.reduce((sum: any, item: any) => {
  //   return sum + item?.stock?.price * item?.quantity;
  // }, 0);

  const paymentMethod = [
    {
      label: baseCurrency === "USD" ? "Paystack (USD)" : "Paystack",
      description: "",
      type: "card",
      value: baseCurrency === "USD" ? "PAYSTACK_USD" : "PAYSTACK",
    },
    {
      label: "Bank Transfer",
      description: "Pay into the merchant's bank account.",
      type: "transfer",
      value: "DIRECT_TRANSFER",
    },
  ];

  // Modify your delivery options query to keep the original structure
  const {
    data: deliveryOptionsData,
    isLoading: deliveryOptionsLoading,
    isError: isDeliveryOptionsError,
    error: deliveryOptionsError,
    refetch,
  } = useQuery({
    queryKey: [
      isAuthenticated ? "delivery-options" : "guest-delivery-options",
      country,
      state,
      ...(isAuthenticated ? [] : [cart]),
    ],
    queryFn: () => {
      if (isAuthenticated) {
        return getDeliveryOptionsFn(state as string, country as string);
      } else {
        // Guest delivery options with cart items
        if (!cart?.length) {
          throw new Error("Cart is empty");
        }

        const cartItems = cart.map((item: any) => ({
          stock_id: item.stock.id,
          quantity: item.quantity,
        }));

        return getGuestDeliveryOptionsFn(
          state as string,
          country as string,
          cartItems,
        );
      }
    },
    enabled: !!state && !!country && (!isAuthenticated ? !!cart?.length : true),
  });

  // // Calculate the total amount to be paid
  // const sumTotalAmount =
  //   totalPrice +
  //   (selectedShippingMethod?.amount || 0) +
  //   (deliveryOptionsData?.data?.vat || 0);

  const webOrderSaleMutation = useMutation({
    mutationFn: async (data: any) => {
      // For bank transfer, upload receipt first
      if (data.paymentMethod === "DIRECT_TRANSFER" && receiptFile) {
        setIsUploadingReceipt(true);
        try {
          const receiptUrl = await uploadFileToBackend(
            receiptFile,
            "receipts",
            true,
          ); // false for admin endpoint
          data.receiptUrl = receiptUrl;
        } catch (error) {
          setIsUploadingReceipt(false);
          throw new Error("Failed to upload receipt");
        }
        setIsUploadingReceipt(false);
      }

      const response = await webOrderSaleFn(data);
      return response;
    },
    onSuccess: async (response) => {
      try {
        const paymentLink = response?.data?.paymentLink;

        // For Paystack payments, redirect to payment page
        if (
          paymentLink &&
          (selectedPaymentMethod === "PAYSTACK" ||
            selectedPaymentMethod === "PAYSTACK_USD")
        ) {
          window.location.href = paymentLink;
        } else if (selectedPaymentMethod === "DIRECT_TRANSFER") {
          // For bank transfer, show success message and redirect to orders
          toaster.create({
            type: "success",
            title: "Order placed successfully",
            description:
              "Your order has been received. You will be notified once payment is verified.",
          });

          // Redirect to orders page (not dashboard/orders to avoid payment verification)
          setTimeout(() => {
            window.location.href = "/orders";
          }, 2000);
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
      setIsUploadingReceipt(false);
      toaster.create({
        type: "error",
        title: error?.response?.data?.message || "Transaction failed",
      });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  // Handle disclaimer modal flow
  const handlePlaceOrder = () => {
    if (!isAuthenticated && !guestInfo) {
      toaster.create({
        type: "error",
        title: "Please fill in your information first",
        description: "Complete the guest information form to continue",
      });
      setGuestCheckoutStep("info");
      return;
    }

    if (!selectedShippingMethod) {
      toaster.create({
        type: "error",
        title: "Please select a shipping method",
      });
      return;
    }

    // For Bank Transfer, validate receipt upload
    if (selectedPaymentMethod === "DIRECT_TRANSFER" && !receiptFile) {
      toaster.create({
        type: "error",
        title: "Receipt required",
        description: "Please upload your payment receipt for bank transfer",
      });
      return;
    }

    setShowDisclaimerModal(true);
  };

  const handleDisclaimerAgree = async () => {
    setShowDisclaimerModal(false);

    try {
      let receiptUrl = "";

      // If it's a bank transfer, upload the receipt first
      if (selectedPaymentMethod === "DIRECT_TRANSFER" && receiptFile) {
        setIsUploadingReceipt(true);
        try {
          receiptUrl = await uploadFileToBackend(receiptFile, "receipts", true); // false for admin endpoint
        } catch (error) {
          setIsUploadingReceipt(false);
          toaster.create({
            type: "error",
            title: "Failed to upload receipt",
            description: "Please try uploading the receipt again",
          });
          return;
        }
        setIsUploadingReceipt(false);
      }

      if (isAuthenticated) {
        // Proceed with authenticated user order placement
        webOrderSaleMutation.mutate({
          shippingAddressId: selectedShippingMethod?.id,
          deliveryType: selectedShippingMethod?.type,
          paymentMethod: selectedPaymentMethod,
          receiptUrl: receiptUrl || undefined,
        });
      } else {
        // Proceed with guest checkout
        if (!guestInfo) {
          toaster.create({
            type: "error",
            title: "Guest information is missing",
          });
          return;
        }

        const orderData = {
          shippingAddressId: selectedShippingMethod?.id || "",
          deliveryType: selectedShippingMethod?.type || "",
          paymentMethod: selectedPaymentMethod,
          receiptUrl: receiptUrl || undefined,
        };

        webOrderSaleMutation.mutate(orderData);
      }
    } catch (error) {
      toaster.create({
        type: "error",
        title: "Failed to process order",
        description: "Please try again",
      });
    }
  };

  const handleDisclaimerCancel = () => {
    setShowDisclaimerModal(false);
  };

  // Handle guest information submission
  const handleGuestInfoSubmit = (data: GuestCustomer) => {
    setGuestInfo(data);
    setGuestCheckoutStep("shipping");
    toaster.create({
      type: "success",
      title: "Information saved successfully",
      description: "You can now proceed to select shipping options",
    });
  };

  const [selectedDeliveryType, setSelectedDeliveryType] =
    useState<DeliveryType | null>(null);
  const [expandedDeliveryType, setExpandedDeliveryType] =
    useState<DeliveryType | null>(null);

  // Get the available delivery types (ABC_TERMINAL, STORE_PICKUP, HOME_DELIVERY)
  // Safely get delivery types
  const deliveryTypes = deliveryOptionsData?.data?.options
    ? (Object.keys(deliveryOptionsData.data.options) as DeliveryType[]).filter(
        (type): type is DeliveryType => {
          // For USD currency, only show HOME_DELIVERY option
          if (baseCurrency === "USD" && type !== "HOME_DELIVERY") {
            return false;
          }
          return (
            deliveryOptionsData.data?.options?.[type as DeliveryType] !==
            undefined
          );
        },
      )
    : [];

  const toggleDeliveryType = (type: DeliveryType) => {
    setExpandedDeliveryType(type);
    setSelectedDeliveryType(type);

    // Clear selected method if it's not from the new type
    if (
      selectedShippingMethod &&
      !deliveryOptionsData?.data?.options?.[type]?.some(
        (opt) => opt.id === selectedShippingMethod.id,
      )
    ) {
      setShippingMethod(undefined);
    }
  };

  const handleMethodSelect = (method: IDeliveryOption) => {
    setShippingMethod(method);
    setMockFetchDeliveryFee(true);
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
                        variant="plain"
                        color="primary"
                        fontWeight={600}
                        fontSize={{ base: "14px", sm: "16px" }}
                        px={0}
                        py={0}
                        minWidth={0}
                        height="fit-content"
                        textDecoration="underline"
                        onClick={() => setChangeAddressOpen(true)}
                      >
                        Update shipping address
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
                <form onSubmit={formik.handleSubmit} noValidate>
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
                        fieldRootProps={{
                          invalid:
                            formik.touched.country && !!formik.errors.country,
                        }}
                        formErrorMessage={formik.errors.country}
                        options={countryOptions}
                        required
                        label="Country"
                        placeholder="Select country"
                        searchPlaceholder="Search country..."
                        value={formik.values.country}
                        onChange={(value) => {
                          formik.setFieldValue("country", value);
                          formik.setFieldValue("state", "");
                          setInternationalState("");
                        }}
                      />
                      {/* <CustomSelect
                        options={
                          stateOptions
                        }
                        label="State"
                        placeholder="Select state"
                        searchPlaceholder="Search state..."
                        value={state as string}
                        onChange={(value) => setState(value)}
                      /> */}
                      {formik.values.country === "Nigeria" ? (
                        <CustomSelect
                          fieldRootProps={{
                            invalid:
                              formik.touched.state && !!formik.errors.state,
                          }}
                          formErrorMessage={formik.errors.state}
                          options={stateOptions}
                          required
                          label="State"
                          placeholder="Select state"
                          searchPlaceholder="Search state..."
                          value={formik.values.state}
                          onChange={(value) =>
                            formik.setFieldValue("state", value)
                          }
                        />
                      ) : (
                        <CustomInput
                          fieldRootProps={{
                            invalid:
                              formik.touched.state && !!formik.errors.state,
                          }}
                          formErrorMessage={formik.errors.state}
                          required
                          label="State"
                          inputProps={{
                            placeholder: "Enter state",
                            required: true,
                            value: internationalState,
                            onChange: (e) =>
                              setInternationalState(e.target.value),
                          }}
                        />
                      )}
                    </Flex>

                    <Flex gap={6}>
                      <CustomInput
                        fieldRootProps={{
                          invalid: formik.touched.city && !!formik.errors.city,
                        }}
                        formErrorMessage={formik.errors.city}
                        required
                        label="Town / City"
                        inputProps={{
                          placeholder: "Enter town or city",
                          required: true,
                          ...formik.getFieldProps("city"),
                        }}
                      />
                      <CustomInput
                        fieldRootProps={{
                          invalid:
                            formik.touched.postalCode &&
                            !!formik.errors.postalCode,
                        }}
                        formErrorMessage={formik.errors.postalCode}
                        required={formik.values.country !== "Nigeria"}
                        label="ZIP Code"
                        inputProps={{
                          placeholder: "Enter ZIP code",
                          required: formik.values.country !== "Nigeria",
                          ...formik.getFieldProps("postalCode"),
                        }}
                      />
                    </Flex>
                    <CustomTextArea
                      fieldRootProps={{
                        invalid:
                          formik.touched.address && !!formik.errors.address,
                      }}
                      formErrorMessage={formik.errors.address}
                      required
                      label="Street Address"
                      textAreaProps={{
                        placeholder: "Enter detailed address",
                        height: "100px",
                        required: true,
                        ...formik.getFieldProps("address"),
                      }}
                    />

                    <Button
                      borderRadius={"20px"}
                      color={"white"}
                      bg={"primary"}
                      fontSize={{ base: "14px", sm: "16px" }}
                      fontWeight={600}
                      disabled={!formik.isValid}
                      loadingText={"Saving address..."}
                      loading={addAddressMutation.isPending}
                      type="submit"
                    >
                      Save
                    </Button>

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
                </form>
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
                            const isExpanded = expandedDeliveryType === type;

                            const filteredOptions = options.filter(
                              (opt) =>
                                opt.id ===
                                (selectedShippingMethod &&
                                  selectedShippingMethod.id),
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
                                          (m) => m.id === selectedValue.value,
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
                                                  : "white",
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
                                                ? "secondary"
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
                                                            type,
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
                                                  {formatPrice(
                                                    item.amount || 0,
                                                  )}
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
                    <VStack justify="center" width="full">
                      <Text
                        color={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? "red.500"
                            : "#575757"
                        }
                        fontSize={{ base: "14px", md: "16px" }}
                        textAlign="center"
                        fontWeight={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? 500
                            : 400
                        }
                        bg={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? "red.50"
                            : undefined
                        }
                        border={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? "1px solid"
                            : undefined
                        }
                        borderColor={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? "red.200"
                            : undefined
                        }
                        borderRadius={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? "xl"
                            : undefined
                        }
                        px={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? 4
                            : undefined
                        }
                        py={
                          isDeliveryOptionsError &&
                          (deliveryOptionsError as any)?.response?.status ===
                            400
                            ? 3
                            : undefined
                        }
                      >
                        {isDeliveryOptionsError &&
                        (deliveryOptionsError as any)?.response?.status === 400
                          ? (deliveryOptionsError as any)?.response?.data
                              ?.message
                          : "Failed to load delivery options. Please check your network and try again!"}
                      </Text>
                      {!(
                        isDeliveryOptionsError &&
                        (deliveryOptionsError as any)?.response?.status === 400
                      ) && (
                        <Button
                          border={"1px solid #97a97c"}
                          color={"primary"}
                          borderRadius={"20px"}
                          bg={"secondary"}
                          onClick={() => refetch()}
                          fontSize={{ base: "14px", sm: "16px" }}
                          fontWeight={600}
                        >
                          <TbReload color="97a97c" /> Retry
                        </Button>
                      )}
                    </VStack>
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
                  onValueChange={(e) =>
                    setPaymentMethod((e.value ?? "") as string)
                  }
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
                            ) : item.type === "transfer" ? (
                              <Stack width={"full"} spaceY={4}>
                                <Text
                                  color={"#575757"}
                                  fontWeight={400}
                                  fontSize={{ base: "14px", sm: "16px" }}
                                >
                                  {item.description}
                                </Text>
                                <Text
                                  color={"#575757"}
                                  fontWeight={400}
                                  fontSize={{ base: "12px", sm: "14px" }}
                                  fontStyle="italic"
                                >
                                  This payment is not confirmed automatically
                                  and requires manual confirmation by the
                                  merchant.
                                </Text>
                                <Text
                                  color={"#575757"}
                                  fontWeight={400}
                                  fontSize={{ base: "12px", sm: "14px" }}
                                  fontStyle="italic"
                                >
                                  Disclaimer: Direct payments to the merchant's
                                  bank account are outside Bumpa's system and
                                  limits our ability to assist with disputes.
                                </Text>
                              </Stack>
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

                {/* Bank Transfer Details Section */}
                {selectedPaymentMethod === "DIRECT_TRANSFER" && (
                  <Stack
                    bg="yellow.50"
                    borderRadius="xl"
                    p={5}
                    gap={4}
                    border="1px solid"
                    borderColor="yellow.200"
                  >
                    <Text
                      color="#1E1E1E"
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Kindly make your payment directly into the bank account
                      below and upload a proof of payment:
                    </Text>

                    <Stack gap={2}>
                      <Text
                        color="#1E1E1E"
                        fontWeight={600}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Account Name: JENNY'S GLOW SKIN CARE ENTERPRISE
                      </Text>
                      {baseCurrency === "NGN" ? (
                        <>
                          <Text
                            color="#1E1E1E"
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            Account No.: 0623666525
                          </Text>
                          <Text
                            color="#1E1E1E"
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            Bank Name: GUARANTEE TRUST BANK (GTB)
                          </Text>
                        </>
                      ) : (
                        <>
                          <Text
                            color="#1E1E1E"
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            Account No.: 0623750000
                          </Text>
                          <Text
                            color="#1E1E1E"
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            Bank Name: GUARANTEE TRUST BANK (GTB)
                          </Text>
                          <Text
                            color="#1E1E1E"
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            Sort Code: 058152926
                          </Text>
                          <Text
                            color="#1E1E1E"
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            Swift Code: GTBINGLA
                          </Text>
                        </>
                      )}
                    </Stack>

                    <Stack gap={3}>
                      <Text
                        color="#1E1E1E"
                        fontWeight={500}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        Made the payment? Upload the payment receipt.
                      </Text>

                      {/* File Upload Area */}
                      <Box
                        border="2px dashed"
                        borderColor={receiptFile ? "green.300" : "gray.300"}
                        borderRadius="xl"
                        p={4}
                        bg={receiptFile ? "green.50" : "gray.50"}
                        cursor="pointer"
                        onClick={handleFileInputClick}
                        _hover={{ bg: receiptFile ? "green.100" : "gray.100" }}
                      >
                        <HStack justify="center" gap={2}>
                          <Box as="span" fontSize="20px">
                            📎
                          </Box>
                          <Text
                            color={receiptFile ? "green.700" : "#575757"}
                            fontWeight={500}
                            fontSize={{ base: "14px", sm: "16px" }}
                            textAlign="center"
                          >
                            {receiptFile
                              ? `Selected: ${receiptFile.name}`
                              : "Click here to upload receipt (Image or PDF)"}
                          </Text>
                        </HStack>
                      </Box>

                      {/* Hidden file input */}
                      <Input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleReceiptFileSelect}
                        style={{ display: "none" }}
                      />

                      {/* Remove receipt button */}
                      {receiptFile && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleRemoveReceipt}
                          colorScheme="red"
                          alignSelf="flex-start"
                        >
                          Remove Receipt
                        </Button>
                      )}
                    </Stack>
                  </Stack>
                )}
              </Stack>
            </Stack>

            {/* Summary */}
            <Stack gap={4}>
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
                          {/* <Text
                            color={"#1E1E1E"}
                            fontWeight={600}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            {" "}
                            ₦{cart?.stock?.price?.toLocaleString()}
                          </Text> */}
                          <PriceDisplay
                            price={cart?.stock?.price}
                            activeDiscount={
                              activeDiscountContext?.activeDiscount
                            }
                            discountPrice={activeDiscountContext?.getDiscountProductPrice(
                              cart?.stock?.price,
                            )}
                          />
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
                      border={"1px solid #97a97c"}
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

                  {isCartLoading || mockFetchDeliveryFee ? (
                    Array.from(Array(3)).map((_, i) => (
                      <HStack key={i} align={"flex-start"} gap="5">
                        <Skeleton height={5} width={5} borderRadius={"full"} />
                        <Stack flex="1" gap={4}>
                          <Skeleton height="4" width="40%" />
                          <Skeleton height="4" />
                        </Stack>
                      </HStack>
                    ))
                  ) : (
                    <CheckoutSummary
                      subtotal={subtotal}
                      vat={vat}
                      totalWeight={totalWeight}
                      discountAmount={discountAmount}
                      deliveryFee={selectedShippingMethod?.amount ?? undefined}
                      selectedShippingMethod={selectedShippingMethod}
                      deliveryFeeLabel="Delivery Fee"
                      total={total + (selectedShippingMethod?.amount ?? 0)}
                    />
                  )}

                  {/* <Stack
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
                        ₦{subtotal?.toLocaleString() || 0}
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
                  </Stack> */}
                </Stack>
              </Stack>
              {/* Place order */}
              <Button
                borderRadius={"20px"}
                color={"white"}
                bg={"primary"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
                disabled={
                  !(selectedShippingMethod && state) ||
                  (selectedPaymentMethod === "DIRECT_TRANSFER" &&
                    !receiptFile) ||
                  (isDeliveryOptionsError &&
                    (deliveryOptionsError as any)?.response?.status === 400)
                }
                _disabled={{
                  cursor: "not-allowed",
                  bgColor: "#b5b7b6",
                  pointerEvents: "none",
                }}
                loadingText={
                  isUploadingReceipt
                    ? "Uploading receipt..."
                    : selectedPaymentMethod === "DIRECT_TRANSFER"
                      ? "Placing order..."
                      : "Processing order..."
                }
                loading={webOrderSaleMutation.isPending || isUploadingReceipt}
                onClick={handlePlaceOrder}
              >
                {selectedPaymentMethod === "DIRECT_TRANSFER"
                  ? "I'VE MADE PAYMENT"
                  : "Place order"}
              </Button>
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
        <RadioGroup.Root
          value={selectedAddress?.id || ""}
          onValueChange={(val) => {
            handleAddressChange(val.value || "");
            setChangeAddressOpen(false);
          }}
          colorPalette="green"
        >
          <Stack spaceY={4}>
            {addressesOptions!?.map((item) => (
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
                  </Stack>
                </RadioGroup.ItemText>
              </RadioGroup.Item>
            ))}
          </Stack>
        </RadioGroup.Root>

        <HStack gap={4} width="full" mt={6}>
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
      </CustomDialog>

      {/* Disclaimer Modal */}
      <DisclaimerModal
        isOpen={showDisclaimerModal}
        onClose={handleDisclaimerCancel}
        onAgree={handleDisclaimerAgree}
        isProcessing={webOrderSaleMutation.isPending}
      />
    </>
  );
};

export default ShippingAndCheckout;
