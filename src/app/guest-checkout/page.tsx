"use client";

import AddProductsModal from "@/components/cart/AddProductsModal";
import CheckoutSummary from "@/components/cart/CheckoutSummary";
import GuestInformationForm from "@/components/cart/guestInformationForm";
import { ClientRelatedProducts } from "@/components/shared/ClientRelatedProducts";
import DisclaimerModal from "@/components/shared/disclaimerModal";
import BankTransferDisclaimerModal from "@/components/shared/bankTransferDisclaimerModal";
import EmptyItem from "@/components/shared/emptyItem";
import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PriceDisplay from "@/components/shared/PriceDisplay";
import { toaster } from "@/components/ui/toaster";
import { getGuestDeliveryOptionsFn } from "@/features/cart/cartApi";
import {
  GuestCheckoutData,
  guestCheckoutFn,
} from "@/features/cart/guestCheckoutApi";
import { useCart } from "@/features/cart/useCart";
import { useGuestCartRecalculate } from "@/features/cart/useGuestCartRecalculate";
import useActiveDiscount from "@/features/discount/useActiveDiscount";
import { uploadFileToBackend } from "@/features/others/uploadFile";
import { createBookingFn, updateBookingFn } from "@/features/booking/bookingApi";
import { savePendingGuestPayment } from "@/features/cart/pendingGuestPayment";
import {
  loadBookingSession,
  clearBookingSession,
  loadActiveBooking,
  saveActiveBooking,
  clearActiveBooking,
} from "@/features/booking/bookingSession";
import { useCurrency } from "@/providers/CurrencyProvider";
import { gramsToKg } from "@/utils/constants";
import { DeliveryType, GuestCustomer } from "@/utils/types";
import {
  Box,
  Button,
  Circle,
  Flex,
  HStack,
  RadioGroup,
  Separator,
  Skeleton,
  Stack,
  Text,
  VStack,
  Image,
} from "@chakra-ui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useRef, Suspense } from "react";

type CheckoutStep = "information" | "shipping" | "payment";

interface DeliveryOption {
  id: string;
  name: string;
  type: DeliveryType;
  amount: number | null;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
}

// Custom stepper component for Chakra UI v3
const StepItem = ({
  index,
  title,
  description,
  isActive,
  isCompleted,
  isLast,
}: {
  index: number;
  title: string;
  description: string;
  isActive: boolean;
  isCompleted: boolean;
  isLast: boolean;
}) => (
  <Flex align="center" flex="1">
    <VStack gap={2} align="center" flex="1">
      <Circle
        size="40px"
        bg={isCompleted ? "green.500" : isActive ? "primary" : "gray.200"}
        color={isCompleted || isActive ? "white" : "gray.500"}
        fontWeight="bold"
        border={isActive && !isCompleted ? "2px solid" : "none"}
        borderColor={isActive && !isCompleted ? "primary" : "transparent"}
      >
        {isCompleted ? "✓" : index + 1}
      </Circle>
      <VStack gap={0} align="center">
        <Text
          fontSize="sm"
          fontWeight="600"
          color={isCompleted || isActive ? "#1E1E1E" : "#575757"}
        >
          {title}
        </Text>
        <Text fontSize="xs" color="#575757" textAlign="center">
          {description}
        </Text>
      </VStack>
    </VStack>
    {!isLast && (
      <Box
        flex="1"
        height="2px"
        bg={isCompleted ? "green.500" : "gray.200"}
        mx={4}
      />
    )}
  </Flex>
);

const GuestCheckoutContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { cart, totalItems, clearCart, addToCart } = useCart();
  const { baseCurrency, formatPrice } = useCurrency();

  // Format cart items for API calls
  const cartItems =
    cart
      ?.map((item: any) => {
        // Validate each cart item before mapping
        if (
          !item.stock?.id ||
          !item.quantity ||
          typeof item.quantity !== "number"
        ) {
          return null;
        }
        return {
          stock_id: item.stock.id,
          quantity: item.quantity,
        };
      })
      .filter(
        (
          item: { stock_id: any; quantity: number | null | undefined } | null,
        ) => {
          // Filter out null items and validate cart item data
          return (
            item !== null &&
            item.stock_id &&
            typeof item.quantity === "number" &&
            item.quantity > 0 &&
            item.quantity !== null &&
            item.quantity !== undefined
          );
        },
      ) || [];

  const { data: cartTotals, isLoading: isCartLoading } =
    useGuestCartRecalculate(cartItems, totalItems > 0);

  // Detect insufficient stock returned from recalculate-guest endpoint
  const insufficientStockMessage = (cartTotals as any)?.stockError ?? null;
  const activeDiscountContext = useActiveDiscount();

  // State management
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("information");
  const [guestInfo, setGuestInfo] = useState<GuestCustomer | null>(null);
  const [selectedDeliveryOption, setSelectedDeliveryOption] =
    useState<DeliveryOption | null>(null);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [showBankTransferModal, setShowBankTransferModal] = useState(false);
  const [isAddProductsOpen, setIsAddProductsOpen] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [manageToken, setManageToken] = useState<string | null>(null);
  const bookingHydratedRef = useRef(false);

  // Payment method state
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    "PAYSTACK" | "PAYSTACK_USD" | "DIRECT_TRANSFER"
  >("PAYSTACK");

  // Receipt upload state for bank transfer
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isUploadingReceipt, setIsUploadingReceipt] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Delivery selection state (matching authenticated flow)
  const [selectedDeliveryType, setSelectedDeliveryType] =
    useState<DeliveryType | null>(null);
  const [expandedDeliveryType, setExpandedDeliveryType] =
    useState<DeliveryType | null>(null);

  // Cart items expansion state
  const [isCartExpanded, setIsCartExpanded] = useState(false);

  // Cart calculations
  const subtotal = cartTotals?.data?.subtotal || 0;
  const vat = cartTotals?.data?.vat || 0;
  const discountAmount = cartTotals?.data?.discountAmount || 0;
  const totalWeight = cartTotals?.data?.totalWeight || 0;
  const total = cartTotals?.data?.total || 0;

  // Delivery options query
  const {
    data: deliveryOptionsData,
    isLoading: deliveryOptionsLoading,
    refetch: refetchDeliveryOptions,
  } = useQuery({
    queryKey: [
      "guest-delivery-options",
      guestInfo?.country,
      guestInfo?.state,
      cartItems,
    ],
    queryFn: () => {
      if (!guestInfo?.state || !guestInfo?.country || !cartItems?.length) {
        throw new Error("Missing required data for delivery options");
      }

      return getGuestDeliveryOptionsFn(
        guestInfo.state,
        guestInfo.country,
        cartItems,
      );
    },
    enabled: !!guestInfo?.state && !!guestInfo?.country && !!cartItems?.length,
    staleTime: 0, // Always consider data stale to force refetch
    gcTime: 0, // Don't cache the data
    refetchOnMount: true, // Always refetch when component mounts
    refetchOnWindowFocus: false, // Don't refetch on window focus
  });

  // Guest checkout mutation
  const guestCheckoutMutation = useMutation({
    mutationFn: async (data: GuestCheckoutData) => {
      const response = await guestCheckoutFn(data);
      return response;
    },
    onSuccess: async (response) => {
      try {
        // The booking is now an order and can't be updated; a new checkout starts a new one
        clearActiveBooking();

        if (
          selectedPaymentMethod === "PAYSTACK" ||
          selectedPaymentMethod === "PAYSTACK_USD"
        ) {
          const paymentLink = response?.data?.paymentLink;
          if (paymentLink) {
            // Keep the cart: Paystack returns the guest to /cart, which empties it only once
            // this order is confirmed paid (a cancelled payment leaves the cart as it was)
            savePendingGuestPayment(
              response?.data?.sale?.orderNumber,
              guestInfo?.email || "",
            );
            window.location.href = paymentLink;
          }
        } else {
          // Bank transfer success - show success message and clear cart
          toaster.create({
            type: "success",
            title: "Order placed successfully!",
            description:
              "Your order has been submitted. We'll confirm your payment and process your order shortly.",
          });

          // Clear cart and redirect
          clearCart(); // Clear local cart state
          queryClient.invalidateQueries({ queryKey: ["cart"] }); // Invalidate cart queries
          router.push("/cart");
        }
      } catch (error) {
        console.error("Error in guest checkout onSuccess:", error);
        toaster.create({
          type: "error",
          title: "Error processing guest checkout",
        });
      }
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: error?.response?.data?.message || "Guest checkout failed",
      });
    },
  });

  // Redirect if cart is empty - unless we're about to hydrate from a resumed booking
  useEffect(() => {
    const resumingBooking = !!searchParams.get("bookingId");
    if (totalItems === 0 && !resumingBooking && !bookingHydratedRef.current) {
      router.push("/cart");
    }
  }, [totalItems, router, searchParams]);

  // A reload in the same tab reuses the booking already created for this checkout
  useEffect(() => {
    if (searchParams.get("bookingId")) return;
    const active = loadActiveBooking();
    if (active) {
      setBookingId(active.id);
      setManageToken(active.manageToken);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Resume a booking created earlier (from the "manage my booking" page)
  useEffect(() => {
    const resumeBookingId = searchParams.get("bookingId");
    if (!resumeBookingId || bookingHydratedRef.current) return;

    try {
      const session = loadBookingSession(resumeBookingId);
      if (!session) return;

      bookingHydratedRef.current = true;
      setBookingId(session.id);
      if (session.manageToken) {
        setManageToken(session.manageToken);
        saveActiveBooking({ id: session.id, manageToken: session.manageToken });
      }
      setGuestInfo(session.guestInfo);

      clearCart();
      (session.cartItems || []).forEach((item: any) => {
        addToCart(
          { stockId: item.stockId, quantity: item.quantity },
          {
            id: item.stockId,
            name: item.name,
            images: item.images,
            weight: item.weight,
            price: item.price,
            currency: item.currency,
          },
        );
      });

      setCurrentStep("shipping");
      clearBookingSession();

      toaster.create({
        type: "success",
        title: "Booking resumed",
        description: "Your saved cart and information have been loaded.",
      });
    } catch (error) {
      console.error("Failed to resume booking:", error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Automatically select payment method based on currency
  useEffect(() => {
    if (baseCurrency === "USD") {
      setSelectedPaymentMethod("PAYSTACK_USD");
    } else {
      setSelectedPaymentMethod("PAYSTACK");
    }
  }, [baseCurrency]);

  // Clear delivery selections when currency changes to USD (only HOME_DELIVERY allowed)
  useEffect(() => {
    if (
      baseCurrency === "USD" &&
      selectedDeliveryOption &&
      selectedDeliveryOption.type !== "HOME_DELIVERY"
    ) {
      setSelectedDeliveryOption(null);
      setSelectedDeliveryType(null);
      setExpandedDeliveryType(null);
    }
  }, [baseCurrency, selectedDeliveryOption]);

  // Auto-refetch delivery options when switching to shipping step
  useEffect(() => {
    if (currentStep === "shipping" && guestInfo?.country && guestInfo?.state) {
      refetchDeliveryOptions();
    }
  }, [
    currentStep,
    guestInfo?.country,
    guestInfo?.state,
    refetchDeliveryOptions,
  ]);

  // Step progression handlers
  const handleGuestInfoSubmit = async (
    data: GuestCustomer,
    turnstileToken: string | null,
  ) => {
    setGuestInfo(data);

    // Clear any existing delivery option selection since we're updating guest info
    setSelectedDeliveryOption(null);
    setSelectedDeliveryType(null);
    setExpandedDeliveryType(null);

    // Move to shipping step first
    setCurrentStep("shipping");

    // Save a booking (draft cart + info) so the guest can resume later by email.
    // This is a value-add, not a hard requirement - never block the step transition on it.
    const bookingCartItems = cart.map((item: any) => ({
      stockId: item.stock.id,
      quantity: item.quantity,
    }));
    const rememberBooking = (response: { data?: { id?: string; manageToken?: string } }) => {
      const id = response?.data?.id;
      const token = response?.data?.manageToken;
      if (!id || !token) return;
      setBookingId(id);
      setManageToken(token);
      saveActiveBooking({ id, manageToken: token });
    };

    const createBooking = () =>
      createBookingFn({
        guestInfo: data,
        cartItems: bookingCartItems,
        turnstileToken: turnstileToken || undefined,
      })
        .then(rememberBooking)
        .catch((error) => {
          console.error("Failed to save booking (non-blocking):", error);
        });

    if (bookingId && manageToken) {
      // Editing step 1 again: update the same booking instead of creating another
      updateBookingFn({
        token: manageToken,
        guestInfo: data,
        cartItems: bookingCartItems,
      })
        .then(rememberBooking)
        .catch((error) => {
          console.error("Failed to update booking (non-blocking):", error);
          // 410 expired / 409 already an order: the booking can't be used any more, so start a
          // fresh one now. Other errors (validation, a removed product) leave the booking as is.
          if ([409, 410].includes(error?.response?.status)) {
            clearActiveBooking();
            setBookingId(null);
            setManageToken(null);
            createBooking();
          }
        });
    } else if (!bookingId) {
      createBooking();
    }

    // Force refetch delivery options after a brief delay to ensure step transition is complete
    setTimeout(async () => {
      try {
        // Clear cached delivery options
        await queryClient.invalidateQueries({
          queryKey: ["guest-delivery-options"],
        });

        await queryClient.removeQueries({
          queryKey: ["guest-delivery-options"],
        });

        // Refetch with updated guest information
        await refetchDeliveryOptions();

        toaster.create({
          type: "success",
          title: "Information saved successfully",
          description: "Delivery options updated",
        });
      } catch (error) {
        console.error("Error refetching delivery options:", error);
        toaster.create({
          type: "success",
          title: "Information saved successfully",
          description: "Please select a delivery option",
        });
      }
    }, 200);
  };

  const handleDeliveryOptionSelect = (option: DeliveryOption) => {
    setSelectedDeliveryOption(option);
    setCurrentStep("payment");
  };

  // Delivery type handlers (matching authenticated flow)
  const toggleDeliveryType = (type: DeliveryType) => {
    setExpandedDeliveryType(expandedDeliveryType === type ? null : type);
    setSelectedDeliveryType(type);

    // Clear selected method if it's not from the new type
    if (selectedDeliveryOption && selectedDeliveryOption.type !== type) {
      setSelectedDeliveryOption(null);
    }
  };

  const handleMethodSelect = (method: DeliveryOption) => {
    setSelectedDeliveryOption(method);
    setSelectedDeliveryType(method.type as DeliveryType);
  };

  // Receipt upload handlers
  const handleReceiptFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type - now includes PDFs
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
        description:
          "Please upload a valid image file (JPEG, PNG, WebP) or PDF",
      });
      return;
    }

    // Validate file size (1MB limit)
    const maxSize = 1 * 1024 * 1024; // 1MB in bytes
    if (file.size > maxSize) {
      toaster.create({
        type: "error",
        title: "File too large",
        description: "Please upload a file smaller than 1MB",
      });
      return;
    }

    setReceiptFile(file);
  };

  const handleRemoveReceipt = () => {
    setReceiptFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Helper to safely get options for a type
  const getOptionsForType = (type: DeliveryType): DeliveryOption[] => {
    if (!deliveryOptionsData?.data?.options) return [];
    const options = deliveryOptionsData.data.options[type];
    return Array.isArray(options)
      ? options.map((option) => ({ ...option, type }))
      : [];
  };

  // Get available delivery types
  const deliveryTypes = deliveryOptionsData?.data?.options
    ? (Object.keys(deliveryOptionsData.data.options) as DeliveryType[]).filter(
        (type): type is DeliveryType => {
          // For USD currency, only show HOME_DELIVERY option
          if (baseCurrency === "USD" && type !== "HOME_DELIVERY") {
            return false;
          }
          return deliveryOptionsData.data?.options?.[type] !== undefined;
        },
      )
    : [];

  const handlePlaceOrder = () => {
    if (!guestInfo || !selectedDeliveryOption) {
      toaster.create({
        type: "error",
        title: "Missing information",
        description: "Please complete all steps before placing order",
      });
      return;
    }

    // Validate receipt upload for bank transfer
    if (selectedPaymentMethod === "DIRECT_TRANSFER" && !receiptFile) {
      toaster.create({
        type: "error",
        title: "Receipt required",
        description: "Please upload your payment receipt for bank transfer",
      });
      return;
    }

    if (
      selectedPaymentMethod === "PAYSTACK" ||
      selectedPaymentMethod === "PAYSTACK_USD"
    ) {
      setShowDisclaimerModal(true);
    } else {
      setShowBankTransferModal(true);
    }
  };

  const handleDisclaimerAgree = () => {
    setShowDisclaimerModal(false);
    processOrder();
  };

  const handleBankTransferAgree = async () => {
    setShowBankTransferModal(false);
    await processOrder();
  };

  const processOrder = async () => {
    if (!guestInfo || !selectedDeliveryOption) return;

    let receiptUrl = "";

    // Upload receipt for bank transfer using public endpoint
    if (selectedPaymentMethod === "DIRECT_TRANSFER" && receiptFile) {
      try {
        setIsUploadingReceipt(true);
        receiptUrl = await uploadFileToBackend(receiptFile, "receipts", true); // true for public endpoint
      } catch (error) {
        toaster.create({
          type: "error",
          title: "Receipt upload failed",
          description: "Failed to upload receipt. Please try again.",
        });
        setIsUploadingReceipt(false);
        return;
      } finally {
        setIsUploadingReceipt(false);
      }
    }

    const checkoutData: GuestCheckoutData = {
      guestInfo: {
        ...guestInfo,
        deliveryType: selectedDeliveryOption.type,
        shippingAddressId: selectedDeliveryOption.id,
      },
      cartItems: cart.map((item: any) => ({
        stockId: item.stock.id,
        quantity: item.quantity,
      })),
      paymentMethod: selectedPaymentMethod,
      receiptUrl: receiptUrl || undefined,
      bookingId: bookingId || undefined,
    };

    guestCheckoutMutation.mutate(checkoutData);
  };

  const handleDisclaimerCancel = () => {
    setShowDisclaimerModal(false);
  };

  const handleBankTransferCancel = () => {
    setShowBankTransferModal(false);
  };

  const currentStepIndex =
    currentStep === "information" ? 0 : currentStep === "shipping" ? 1 : 2;

  // Navigation handlers
  const handleBackToCart = () => {
    router.push("/cart");
  };

  const handleStepBack = () => {
    if (currentStep === "shipping") {
      setCurrentStep("information");
      toaster.create({
        type: "info",
        title: "Editing information",
        description:
          "Your previously entered details have been loaded for editing",
      });
    } else if (currentStep === "payment") {
      setCurrentStep("shipping");
    }
  };

  // Render delivery options (matching authenticated flow exactly)
  const renderDeliveryOptions = () => {
    if (deliveryOptionsLoading) {
      return Array.from(Array(3)).map((_, i) => (
        <HStack key={i} align="flex-start" gap="5">
          <Skeleton height={5} width={5} borderRadius="full" />
          <Stack flex="1" gap={4}>
            <Skeleton height="4" width="40%" />
            <Skeleton height="4" />
          </Stack>
        </HStack>
      ));
    }

    if (!deliveryOptionsData?.data?.options) {
      return (
        <VStack justify="center" width="full">
          <Text color="red.500">
            Failed to load delivery options. Please check your network and try
            again.
          </Text>
        </VStack>
      );
    }

    // Helper function to format delivery type names
    const formatDeliveryTypeName = (type: DeliveryType) => {
      switch (type) {
        case "STORE_PICKUP":
          return "STORE PICKUP";
        case "ABC_TERMINAL":
          return "ABC TERMINAL";
        case "HOME_DELIVERY":
          return "HOME DELIVERY";
        default:
          return (type as string).split("_").join(" ");
      }
    };

    // Order delivery types with STORE_PICKUP first (matching authenticated flow)
    const orderedDeliveryTypes = deliveryTypes.sort((a, b) => {
      const order = ["STORE_PICKUP", "ABC_TERMINAL", "HOME_DELIVERY"];
      return order.indexOf(a) - order.indexOf(b);
    });

    return (
      <Stack separator={<Separator />} spaceY={4} width="full">
        {orderedDeliveryTypes.map((type) => {
          const options = getOptionsForType(type);
          const isExpanded = expandedDeliveryType === type;

          const filteredOptions = options.filter(
            (opt) => opt.id === selectedDeliveryOption?.id,
          );

          const getOptions = () => {
            if (isExpanded && selectedDeliveryOption) return filteredOptions;
            if (isExpanded) return options;
            return [];
          };

          return options.length > 0 ? (
            <Stack key={type} width="full" spaceY={2}>
              {/* Delivery Type Radio Button */}
              <RadioGroup.Root
                value={selectedDeliveryType || ""}
                onValueChange={(value) => {
                  toggleDeliveryType(value.value as DeliveryType);
                }}
                colorPalette="green"
              >
                <RadioGroup.Item
                  value={type}
                  width="full"
                  alignItems="center"
                  gap={4}
                  cursor="pointer"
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
                    cursor="pointer"
                  />
                  <RadioGroup.ItemText width="full">
                    <HStack justify="space-between" width="full">
                      <Text
                        color="#575757"
                        fontWeight={500}
                        fontSize={{ base: "16px", sm: "16px" }}
                      >
                        {formatDeliveryTypeName(type)}
                      </Text>
                    </HStack>
                  </RadioGroup.ItemText>
                </RadioGroup.Item>
              </RadioGroup.Root>

              {isExpanded && (
                <Stack
                  width="full"
                  spaceY={2}
                  bg="gray.100"
                  borderRadius="2xl"
                  pl={4}
                  pt={3}
                  pr={2}
                  pb={3}
                >
                  <RadioGroup.Root
                    value={selectedDeliveryOption?.id || ""}
                    onValueChange={(selectedValue) => {
                      const method = options.find(
                        (m) => m.id === selectedValue.value,
                      );
                      if (method) {
                        handleMethodSelect(method);
                      }
                    }}
                    colorPalette="green"
                  >
                    <Stack width="full" spaceY={3}>
                      {getOptions().map((item) => (
                        <Stack
                          key={item.id}
                          width="full"
                          onClick={() => handleMethodSelect(item)}
                          cursor="pointer"
                          border="1px solid"
                          borderColor={
                            selectedDeliveryOption?.id === item.id
                              ? "primary"
                              : "gray.200"
                          }
                          borderRadius="2xl"
                          p={4}
                          bg={
                            selectedDeliveryOption?.id === item.id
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
                            <Stack gap="0" justify="space-between">
                              <HStack
                                gap={3}
                                justify="space-between"
                                align="center"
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
                                    (item.type as string)?.split("_").join(" ")}
                                </Text>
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
                            <HStack gap="6" justify="space-between">
                              <Text
                                color="#575757"
                                fontWeight={400}
                                fontSize={{
                                  base: "16px",
                                  sm: "16px",
                                }}
                                maxWidth="560px"
                              >
                                {item.city}, {item.state}, {item.country}
                              </Text>
                              <Text
                                color="#575757"
                                fontWeight={600}
                                fontSize={{
                                  base: "16px",
                                  sm: "16px",
                                }}
                              >
                                {formatPrice(item.amount || 0)}
                              </Text>
                            </HStack>
                          </Stack>
                        </Stack>
                      ))}
                    </Stack>
                  </RadioGroup.Root>
                </Stack>
              )}
            </Stack>
          ) : null;
        })}
      </Stack>
    );
  };

  if (totalItems === 0) {
    return (
      <>
        <Header />
        <VStack py={10}>
          <EmptyItem>Your cart is empty!</EmptyItem>
          <Button onClick={handleBackToCart} bg="primary" color="white">
            Go to Cart
          </Button>
        </VStack>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Box
        maxW="1200px"
        mx="auto"
        px={{ base: 2, sm: 4, md: 6 }}
        py={{ base: 4, sm: 8 }}
      >
        {/* Header */}
        <HStack
          justify="space-between"
          mb={{ base: 4, sm: 6, md: 8 }}
          flexWrap="wrap"
          gap={4}
        >
          <VStack align="start" gap={1} flex="1" minW="0">
            <Text
              fontSize={{ base: "xl", sm: "2xl" }}
              fontWeight="bold"
              color="#1E1E1E"
            >
              Guest Checkout
            </Text>
            <Text fontSize={{ base: "xs", sm: "sm" }} color="#575757">
              Complete your order without creating an account
            </Text>
          </VStack>
          <Button
            bg="primary"
            color="white"
            borderRadius="3xl"
            onClick={handleBackToCart}
            _hover={{ opacity: 0.9 }}
            size={{ base: "sm", sm: "md" }}
            fontSize={{ base: "12px", sm: "14px" }}
            flexShrink={0}
          >
            Back to Cart
          </Button>
        </HStack>

        {/* Progress Stepper */}
        <Box
          mb={{ base: 4, sm: 6, md: 8 }}
          p={{ base: 4, sm: 6 }}
          bg="gray.50"
          borderRadius="3xl"
          border="1px solid"
          borderColor="gray.100"
        >
          <Flex align="center" justify="space-between">
            <StepItem
              index={0}
              title="Information"
              description="Your billing details"
              isActive={currentStepIndex === 0}
              isCompleted={currentStepIndex > 0}
              isLast={false}
            />
            <StepItem
              index={1}
              title="Shipping"
              description="Delivery options"
              isActive={currentStepIndex === 1}
              isCompleted={currentStepIndex > 1}
              isLast={false}
            />
            <StepItem
              index={2}
              title="Payment"
              description="Complete your order"
              isActive={currentStepIndex === 2}
              isCompleted={false}
              isLast={true}
            />
          </Flex>
        </Box>

        {/* Main Content Flex Layout */}
        <Flex
          direction={{ base: "column", lg: "row" }}
          gap={{ base: 4, sm: 6, lg: 8 }}
          align="flex-start"
        >
          {/* Main Content */}
          <Box flex="1" width={{ base: "100%", lg: "auto" }}>
            {currentStep === "information" && (
              <GuestInformationForm
                onSubmit={handleGuestInfoSubmit}
                initialData={guestInfo}
                disabled={!!insufficientStockMessage}
                stockError={insufficientStockMessage}
              />
            )}

            {currentStep === "shipping" && guestInfo && (
              <Stack
                border="1px solid #1E1E1E4D"
                borderRadius="3xl"
                gap={6}
                p={{ base: 4, sm: 5 }}
                width="100%"
              >
                <HStack justify="space-between">
                  <Text
                    color="#1E1E1E"
                    fontWeight={700}
                    fontSize={{ base: "18px", sm: "20px" }}
                  >
                    Delivery Options
                  </Text>
                  <Text
                    as="button"
                    fontWeight="bold"
                    textDecoration="underline"
                    color="primary"
                    cursor="pointer"
                    onClick={handleStepBack}
                    _hover={{ opacity: 0.8 }}
                  >
                    Edit Information
                  </Text>
                </HStack>

                {/* Show customer info */}
                <Box bg="#F8F9FA" p={4} borderRadius="3xl">
                  <Text fontSize="sm" color="#575757" mb={2}>
                    Delivering to:
                  </Text>
                  <Text fontWeight={600}>
                    {guestInfo.firstName} {guestInfo.lastName}
                  </Text>
                  <Text fontSize="sm" color="#575757">
                    {guestInfo.streetAddress}, {guestInfo.city},{" "}
                    {guestInfo.state}, {guestInfo.country}
                  </Text>
                </Box>

                {renderDeliveryOptions()}

                {insufficientStockMessage && (
                  <Text
                    color="red.500"
                    fontSize="sm"
                    fontWeight={500}
                    bg="red.50"
                    border="1px solid"
                    borderColor="red.200"
                    borderRadius="xl"
                    px={4}
                    py={3}
                  >
                    {insufficientStockMessage}
                  </Text>
                )}

                {selectedDeliveryOption && (
                  <Button
                    bg="primary"
                    color="white"
                    borderRadius="3xl"
                    onClick={() => setCurrentStep("payment")}
                    size="lg"
                    width="100%"
                    disabled={!!insufficientStockMessage}
                    _disabled={{
                      cursor: "not-allowed",
                      bgColor: "#b5b7b6",
                      pointerEvents: "none",
                    }}
                  >
                    Continue to Payment
                  </Button>
                )}
              </Stack>
            )}

            {currentStep === "payment" &&
              guestInfo &&
              selectedDeliveryOption && (
                <Stack
                  border="1px solid #1E1E1E4D"
                  borderRadius="3xl"
                  gap={6}
                  p={{ base: 4, sm: 5 }}
                  width="100%"
                >
                  <HStack justify="space-between">
                    <Text
                      color="#1E1E1E"
                      fontWeight={700}
                      fontSize={{ base: "18px", sm: "20px" }}
                    >
                      Payment Method
                    </Text>
                    <Text
                      as="button"
                      fontWeight="bold"
                      textDecoration="underline"
                      color="primary"
                      cursor="pointer"
                      onClick={handleStepBack}
                      _hover={{ opacity: 0.8 }}
                    >
                      Change Delivery
                    </Text>
                  </HStack>

                  {/* Payment Method Selection */}
                  <Stack gap={6}>
                    <RadioGroup.Root
                      value={selectedPaymentMethod}
                      onValueChange={(value) => {
                        setSelectedPaymentMethod(
                          value.value as
                            | "PAYSTACK"
                            | "PAYSTACK_USD"
                            | "DIRECT_TRANSFER",
                        );
                        // Clear receipt when switching away from bank transfer
                        if (
                          value.value === "PAYSTACK" ||
                          value.value === "PAYSTACK_USD"
                        ) {
                          setReceiptFile(null);
                        }
                      }}
                      colorPalette="green"
                    >
                      <Stack separator={<Separator />} spaceY={4} width="full">
                        {/* Paystack Option */}
                        <RadioGroup.Item
                          value={
                            baseCurrency === "USD" ? "PAYSTACK_USD" : "PAYSTACK"
                          }
                          width="full"
                          alignItems="flex-start"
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
                          <RadioGroup.ItemText width="full">
                            <Stack width="full" spaceY={4}>
                              <Text
                                color="#575757"
                                fontWeight={700}
                                fontSize={{ base: "14px", sm: "16px" }}
                              >
                                {baseCurrency === "USD"
                                  ? "Paystack (USD)"
                                  : "Paystack"}
                              </Text>
                              <HStack gap={8}>
                                <Image
                                  src="/master.svg"
                                  width="89px"
                                  height="16px"
                                />
                                <Image
                                  src="/visa.svg"
                                  width="47px"
                                  height="16px"
                                />
                                <Image
                                  src="/verve.svg"
                                  width="46px"
                                  height="16px"
                                />
                              </HStack>
                            </Stack>
                          </RadioGroup.ItemText>
                        </RadioGroup.Item>

                        {/* Bank Transfer Option */}
                        <RadioGroup.Item
                          value="DIRECT_TRANSFER"
                          width="full"
                          alignItems="flex-start"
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
                          <RadioGroup.ItemText width="full">
                            <Stack width="full" spaceY={4}>
                              <Text
                                color="#575757"
                                fontWeight={700}
                                fontSize={{ base: "14px", sm: "16px" }}
                              >
                                Bank Transfer
                              </Text>
                              <Text
                                color="#575757"
                                fontWeight={400}
                                fontSize={{ base: "14px", sm: "16px" }}
                              >
                                Pay into the merchant's bank account.
                              </Text>
                              <Stack spaceY={2}>
                                <Text
                                  color="#575757"
                                  fontWeight={400}
                                  fontSize={{ base: "12px", sm: "14px" }}
                                  fontStyle="italic"
                                >
                                  This payment is not confirmed automatically
                                  and requires manual confirmation by the
                                  merchant.
                                </Text>
                                <Text
                                  color="#575757"
                                  fontWeight={400}
                                  fontSize={{ base: "12px", sm: "14px" }}
                                  fontStyle="italic"
                                >
                                  Disclaimer: Direct payments to the merchant's
                                  bank account are outside the system and limits
                                  our ability to assist with disputes.
                                </Text>
                              </Stack>
                            </Stack>
                          </RadioGroup.ItemText>
                        </RadioGroup.Item>
                      </Stack>
                    </RadioGroup.Root>
                  </Stack>

                  {/* Bank Transfer Details - Show when bank transfer is selected */}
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

                      <Stack spaceY={2}>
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

                      <Stack spaceY={4}>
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
                          onClick={() => fileInputRef.current?.click()}
                          _hover={{
                            bg: receiptFile ? "green.100" : "gray.100",
                          }}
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
                        <input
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

                  {/* Submit - customer/delivery recap lives under the order summary */}
                  <VStack align="start" gap={4}>
                    <Button
                      bg="primary"
                      color="white"
                      borderRadius="3xl"
                      size="lg"
                      width="full"
                      onClick={handlePlaceOrder}
                      // Bounce to draw the eye once the order is ready to submit
                      animation="bounce"
                      _hover={{ animation: "none" }}
                      _disabled={{ animation: "none" }}
                      _motionReduce={{ animation: "none" }}
                      loading={
                        guestCheckoutMutation.isPending || isUploadingReceipt
                      }
                      loadingText={
                        isUploadingReceipt
                          ? "Uploading receipt..."
                          : "Processing order..."
                      }
                      disabled={
                        guestCheckoutMutation.isPending ||
                        isUploadingReceipt ||
                        (selectedPaymentMethod === "DIRECT_TRANSFER" &&
                          !receiptFile)
                      }
                    >
                      {selectedPaymentMethod === "PAYSTACK" ||
                      selectedPaymentMethod === "PAYSTACK_USD"
                        ? "Place Order & Pay"
                        : "SUBMIT"}
                    </Button>
                  </VStack>
                </Stack>
              )}
          </Box>

          {/* Order Summary Sidebar */}
          <Box
            minW={{ base: "full", lg: "400px" }}
            width={{ base: "100%", lg: "auto" }}
          >
            <Stack
              border="1px solid #1E1E1E4D"
              borderRadius="3xl"
              gap={4}
              p={{ base: 4, sm: 5 }}
            >
              <Text
                color="#1E1E1E"
                fontWeight={700}
                fontSize={{ base: "16px", sm: "18px" }}
              >
                Order Summary ({totalItems} items)
              </Text>

              {currentStep === "payment" ? (
                <>
                  <CheckoutSummary
                    subtotal={subtotal}
                    vat={vat}
                    totalWeight={totalWeight}
                    discountAmount={discountAmount}
                    deliveryFee={selectedDeliveryOption?.amount}
                    selectedShippingMethod={selectedDeliveryOption}
                    deliveryFeeLabel="Delivery Fee"
                    total={total + (selectedDeliveryOption?.amount || 0)}
                  />

                  {guestInfo && (
                    <Box bg="#F8F9FA" p={4} borderRadius="3xl" width="full">
                      <Text fontSize="sm" color="#575757" mb={2}>
                        Customer Information:
                      </Text>
                      <Text fontWeight={600}>
                        {guestInfo.firstName} {guestInfo.lastName}
                      </Text>
                      <Text fontSize="sm">{guestInfo.email}</Text>
                      <Text fontSize="sm">{guestInfo.phoneNumber}</Text>
                    </Box>
                  )}

                  {selectedDeliveryOption && (
                    <Box bg="#F8F9FA" p={4} borderRadius="3xl" width="full">
                      <Text fontSize="sm" color="#575757" mb={2}>
                        Delivery Method:
                      </Text>
                      <Text fontWeight={600}>
                        {selectedDeliveryOption.type?.split("_").join(" ")}
                        {" - "}
                        {selectedDeliveryOption.name && (
                          <>{selectedDeliveryOption.name}</>
                        )}
                      </Text>
                      <Text fontSize="sm">
                        {formatPrice(selectedDeliveryOption.amount || 0)}
                      </Text>
                    </Box>
                  )}
                </>
              ) : (
                <>
                  {isCartLoading ? (
                    Array.from(Array(2)).map((_, i) => (
                      <HStack key={i} align="flex-start" gap="5">
                        <Skeleton height={16} width={16} borderRadius="md" />
                        <Stack flex="1" gap={2}>
                          <Skeleton height="4" width="60%" />
                          <Skeleton height="3" width="40%" />
                        </Stack>
                      </HStack>
                    ))
                  ) : (
                    <Stack spaceY={3}>
                      {cart
                        ?.slice(0, isCartExpanded ? cart.length : 3)
                        .map((item: any) => (
                          <HStack key={item.id} gap={3}>
                            <Box
                              width="60px"
                              height="60px"
                              borderRadius="md"
                              overflow="hidden"
                              bg="#F5F5F5"
                              position="relative"
                              display="flex"
                              alignItems="center"
                              justifyContent="center"
                            >
                              {item.stock?.images?.[0] ? (
                                <img
                                  src={item.stock.images[0]}
                                  alt={item.stock?.name}
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                  }}
                                />
                              ) : (
                                <Text fontSize="xs" color="#999">
                                  No Image
                                </Text>
                              )}
                              <Box
                                position="absolute"
                                bottom="0"
                                right="0"
                                bg="primary"
                                color="white"
                                fontSize="xs"
                                fontWeight="bold"
                                px={1.5}
                                py={0.5}
                                borderRadius="md 0 0 0"
                                minW="20px"
                                textAlign="center"
                              >
                                {item.quantity}
                              </Box>
                            </Box>
                            <VStack align="start" gap={0} flex="1">
                              <Text
                                fontSize="sm"
                                fontWeight={600}
                                lineClamp={1}
                              >
                                {item.stock?.name}
                              </Text>
                              <PriceDisplay
                                price={item.stock?.price}
                                activeDiscount={
                                  activeDiscountContext?.activeDiscount
                                }
                                discountPrice={activeDiscountContext?.getDiscountProductPrice(
                                  item.stock?.price,
                                )}
                              />
                            </VStack>
                            <VStack align="end" gap={0}>
                              <Text fontSize="sm" fontWeight={600}>
                                {formatPrice(
                                  (activeDiscountContext?.activeDiscount
                                    ? activeDiscountContext.getDiscountProductPrice(
                                        item.stock?.price,
                                      )
                                    : item.stock?.price) * item.quantity,
                                )}
                              </Text>
                              {activeDiscountContext?.activeDiscount && (
                                <Text
                                  fontSize="xs"
                                  color="#575757"
                                  textDecor="line-through"
                                >
                                  {formatPrice(
                                    item.stock?.price * item.quantity,
                                  )}
                                </Text>
                              )}
                            </VStack>
                          </HStack>
                        ))}
                      {cart.length > 3 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setIsCartExpanded(!isCartExpanded)}
                          color="primary"
                          fontWeight={600}
                          _hover={{ bg: "primary.50" }}
                          display="flex"
                          alignItems="center"
                          gap={2}
                        >
                          {isCartExpanded ? (
                            <>
                              Show Less
                              <Box transform="rotate(180deg)">▼</Box>
                            </>
                          ) : (
                            <>
                              +{cart.length - 3} more items
                              <Box transform="rotate(0deg)">▼</Box>
                            </>
                          )}
                        </Button>
                      )}
                    </Stack>
                  )}

                  <HStack justifyContent="space-between">
                    <Text
                      fontWeight={400}
                      color="#575757"
                      fontSize={{ base: "12px", sm: "14px" }}
                    >
                      Total weight
                    </Text>
                    <Text
                      fontWeight={700}
                      color="#97a97c"
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {gramsToKg(totalWeight ?? 0)?.toLocaleString() || 0} kg
                    </Text>
                  </HStack>

                  <Button
                    variant="outline"
                    borderColor="primary"
                    color="primary"
                    borderRadius="3xl"
                    onClick={() => setIsAddProductsOpen(true)}
                  >
                    + Add More Products
                  </Button>
                </>
              )}
            </Stack>
          </Box>
        </Flex>

        <AddProductsModal
          isOpen={isAddProductsOpen}
          onOpenChange={setIsAddProductsOpen}
        />

        {/* Disclaimer Modals */}
        <DisclaimerModal
          isOpen={showDisclaimerModal}
          onClose={handleDisclaimerCancel}
          onAgree={handleDisclaimerAgree}
          isProcessing={guestCheckoutMutation.isPending}
        />

        <BankTransferDisclaimerModal
          isOpen={showBankTransferModal}
          onClose={handleBankTransferCancel}
          onAgree={handleBankTransferAgree}
          isProcessing={guestCheckoutMutation.isPending || isUploadingReceipt}
        />

        {/* Related Products Section */}
        <Box mt={10} px={{ base: 4, md: 6 }}>
          <ClientRelatedProducts />
        </Box>
      </Box>
      <Footer />
    </>
  );
};

// Main exported component with Suspense boundary (useSearchParams requires it)
const GuestCheckoutPage = () => {
  return (
    <Suspense fallback={null}>
      <GuestCheckoutContent />
    </Suspense>
  );
};

export default GuestCheckoutPage;
