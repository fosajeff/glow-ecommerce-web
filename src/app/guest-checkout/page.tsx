"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Box,
  Button,
  Flex,
  HStack,
  Stack,
  Text,
  VStack,
  RadioGroup,
  Separator,
  Skeleton,
  Circle,
  Progress,
} from "@chakra-ui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCart } from "@/features/cart/useCart";
import { GuestCustomer } from "@/utils/types";
import {
  guestCheckoutFn,
  GuestCheckoutData,
} from "@/features/cart/guestCheckoutApi";
import { getGuestDeliveryOptionsFn } from "@/features/cart/cartApi";
import { useGuestCartRecalculate } from "@/features/cart/useGuestCartRecalculate";
import useActiveDiscount from "@/features/discount/useActiveDiscount";
import GuestInformationForm from "@/components/cart/guestInformationForm";
import CheckoutSummary from "@/components/cart/CheckoutSummary";
import DisclaimerModal from "@/components/shared/disclaimerModal";
import PriceDisplay from "@/components/shared/PriceDisplay";
import { toaster } from "@/components/ui/toaster";
import EmptyItem from "@/components/shared/emptyItem";
import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import { ClientRelatedProducts } from "@/components/shared/ClientRelatedProducts";

type CheckoutStep = "information" | "shipping" | "payment";

interface DeliveryOption {
  id: string;
  name: string;
  type: string;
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

const GuestCheckoutPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { cart, totalItems } = useCart();

  // Format cart items for API calls
  const cartItems =
    cart?.map((item: any) => ({
      stock_id: item.stock.id,
      quantity: item.quantity,
    })) || [];

  const { data: cartTotals, isLoading: isCartLoading } =
    useGuestCartRecalculate(cartItems, totalItems > 0);
  const activeDiscountContext = useActiveDiscount();

  // State management
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("information");
  const [guestInfo, setGuestInfo] = useState<GuestCustomer | null>(null);
  const [selectedDeliveryOption, setSelectedDeliveryOption] =
    useState<DeliveryOption | null>(null);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

  // Cart calculations
  const subtotal = cartTotals?.data?.subtotal || 0;
  const vat = cartTotals?.data?.vat || 0;
  const discountAmount = cartTotals?.data?.discountAmount || 0;
  const totalWeight = cartTotals?.data?.totalWeight || 0;
  const total = cartTotals?.data?.total || 0;

  // Delivery options query
  const { data: deliveryOptionsData, isLoading: deliveryOptionsLoading } =
    useQuery({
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
          cartItems
        );
      },
      enabled:
        !!guestInfo?.state && !!guestInfo?.country && !!cartItems?.length,
    });

  // Guest checkout mutation
  const guestCheckoutMutation = useMutation({
    mutationFn: async (data: GuestCheckoutData) => {
      const response = await guestCheckoutFn(data);
      return response;
    },
    onSuccess: async (response) => {
      try {
        const paymentLink = response?.data?.paymentLink;
        if (paymentLink) {
          window.location.href = paymentLink;
        }
        queryClient.invalidateQueries({ queryKey: ["cart"] });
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

  // Redirect if cart is empty
  useEffect(() => {
    if (totalItems === 0) {
      router.push("/cart");
    }
  }, [totalItems, router]);

  // Step progression handlers
  const handleGuestInfoSubmit = async (data: GuestCustomer) => {
    setGuestInfo(data);

    // Invalidate delivery options query to force refetch with new guest info
    await queryClient.invalidateQueries({
      queryKey: ["guest-delivery-options"],
    });

    // Also refetch the specific query with new parameters
    queryClient.refetchQueries({
      queryKey: ["guest-delivery-options", data.country, data.state, cartItems],
    });

    setCurrentStep("shipping");
    toaster.create({
      type: "success",
      title: "Information saved successfully",
      description: "Please select a delivery option",
    });
  };

  const handleDeliveryOptionSelect = (option: DeliveryOption) => {
    setSelectedDeliveryOption(option);
    setCurrentStep("payment");
  };

  const handlePlaceOrder = () => {
    if (!guestInfo || !selectedDeliveryOption) {
      toaster.create({
        type: "error",
        title: "Missing information",
        description: "Please complete all steps before placing order",
      });
      return;
    }
    setShowDisclaimerModal(true);
  };

  const handleDisclaimerAgree = () => {
    setShowDisclaimerModal(false);

    if (!guestInfo || !selectedDeliveryOption) return;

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
    };

    guestCheckoutMutation.mutate(checkoutData);
  };

  const handleDisclaimerCancel = () => {
    setShowDisclaimerModal(false);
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

  // Render delivery options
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
        <Text color="red.500">
          No delivery options available for your location
        </Text>
      );
    }

    const allOptions: DeliveryOption[] = [];
    Object.entries(deliveryOptionsData.data.options).forEach(
      ([type, options]) => {
        if (Array.isArray(options)) {
          allOptions.push(...options.map((option) => ({ ...option, type })));
        }
      }
    );

    return (
      <RadioGroup.Root
        value={selectedDeliveryOption?.id || ""}
        onValueChange={(details) => {
          const option = allOptions.find((opt) => opt.id === details.value);
          if (option) handleDeliveryOptionSelect(option);
        }}
        colorPalette="green"
      >
        <Stack separator={<Separator />} spaceY={4} width="full">
          {allOptions.map((option) => (
            <RadioGroup.Item
              key={option.id}
              value={option.id}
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
                <HStack justify="space-between" width="full">
                  <VStack align="start" gap={1}>
                    <Text fontWeight={600} color="#1E1E1E">
                      {option.name}
                    </Text>
                    {option.address && (
                      <Text fontSize="sm" color="#575757">
                        {option.address}, {option.city}, {option.state}
                      </Text>
                    )}
                  </VStack>
                  <Text fontWeight={600} color="primary">
                    ₦{(option.amount || 0).toLocaleString()}
                  </Text>
                </HStack>
              </RadioGroup.ItemText>
            </RadioGroup.Item>
          ))}
        </Stack>
      </RadioGroup.Root>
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
          <Box flex="1">
            {currentStep === "information" && (
              <GuestInformationForm
                onSubmit={(data) => {
                  setGuestInfo(data);
                  setCurrentStep("shipping");
                }}
                initialData={guestInfo}
              />
            )}

            {currentStep === "shipping" && guestInfo && (
              <Stack
                border="1px solid #1E1E1E4D"
                borderRadius="3xl"
                gap={6}
                p={5}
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

                {selectedDeliveryOption && (
                  <Button
                    bg="primary"
                    color="white"
                    borderRadius="3xl"
                    onClick={() => setCurrentStep("payment")}
                    size="lg"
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
                  p={5}
                >
                  <HStack justify="space-between">
                    <Text
                      color="#1E1E1E"
                      fontWeight={700}
                      fontSize={{ base: "18px", sm: "20px" }}
                    >
                      Order Summary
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

                  {/* Order Review */}
                  <VStack align="start" gap={4}>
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

                    <Box bg="#F8F9FA" p={4} borderRadius="3xl" width="full">
                      <Text fontSize="sm" color="#575757" mb={2}>
                        Delivery Method:
                      </Text>
                      <Text fontWeight={600}>
                        {selectedDeliveryOption.name}
                      </Text>
                      <Text fontSize="sm">
                        ₦{(selectedDeliveryOption.amount || 0).toLocaleString()}
                      </Text>
                    </Box>

                    <Button
                      bg="primary"
                      color="white"
                      borderRadius="3xl"
                      size="lg"
                      width="full"
                      onClick={handlePlaceOrder}
                      loading={guestCheckoutMutation.isPending}
                      loadingText="Processing order..."
                    >
                      Place Order & Pay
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
                  {cart?.slice(0, 3).map((item: any) => (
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
                        <Text fontSize="sm" fontWeight={600} lineClamp={1}>
                          {item.stock?.name}
                        </Text>
                        <PriceDisplay
                          price={item.stock?.price}
                          activeDiscount={activeDiscountContext?.activeDiscount}
                          discountPrice={activeDiscountContext?.getDiscountProductPrice(
                            item.stock?.price
                          )}
                        />
                      </VStack>
                      <VStack align="end" gap={0}>
                        <Text fontSize="sm" fontWeight={600}>
                          ₦
                          {(
                            (activeDiscountContext?.activeDiscount
                              ? activeDiscountContext.getDiscountProductPrice(
                                  item.stock?.price
                                )
                              : item.stock?.price) * item.quantity
                          )?.toLocaleString()}
                        </Text>
                        {activeDiscountContext?.activeDiscount && (
                          <Text
                            fontSize="xs"
                            color="#575757"
                            textDecor="line-through"
                          >
                            ₦
                            {(
                              item.stock?.price * item.quantity
                            )?.toLocaleString()}
                          </Text>
                        )}
                      </VStack>
                    </HStack>
                  ))}
                  {cart.length > 3 && (
                    <Text fontSize="sm" color="#575757" textAlign="center">
                      +{cart.length - 3} more items
                    </Text>
                  )}
                </Stack>
              )}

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
            </Stack>
          </Box>
        </Flex>

        {/* Disclaimer Modal */}
        <DisclaimerModal
          isOpen={showDisclaimerModal}
          onClose={handleDisclaimerCancel}
          onAgree={handleDisclaimerAgree}
          isProcessing={guestCheckoutMutation.isPending}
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

export default GuestCheckoutPage;
