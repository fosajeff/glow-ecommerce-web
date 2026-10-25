"use client";

import { useEffect, useRef, useState } from "react";
import {
  Badge,
  Box,
  Button,
  HStack,
  Image,
  Separator,
  Stack,
  Strong,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { toaster } from "@/components/ui/toaster";
import {
  BookingData,
  getBookingByTokenFn,
  getBookingFn,
  updateBookingReceiptFn,
} from "@/features/booking/bookingApi";
import { saveBookingSession } from "@/features/booking/bookingSession";
import AddBookingProductModal from "@/components/booking/AddBookingProductModal";
import { uploadFileToBackend } from "@/features/others/uploadFile";
import { useCurrency } from "@/providers/CurrencyProvider";
import { gramsToKg } from "@/utils/constants";

type Props = {
  prefillCode?: string;
  token?: string;
};

const verifyBookingValidationSchema = Yup.object().shape({
  accessCode: Yup.string().required("Booking code is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email address is required"),
});

const orderStatusColor: Record<string, string> = {
  BOOKED: "orange",
  SUCCESSFUL: "green",
  CANCELLED: "red",
};

const VerifyBookingSection = ({ prefillCode = "", token = "" }: Props) => {
  const router = useRouter();
  const { formatPrice } = useCurrency();
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isAddProductsOpen, setIsAddProductsOpen] = useState(false);
  const [isUploadingReceipt, setIsUploadingReceipt] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const lookupMutation = useMutation({
    mutationFn: ({
      accessCode,
      email,
    }: {
      accessCode: string;
      email: string;
    }) => getBookingFn(accessCode, email),
    onSuccess: (response) => {
      setBooking(response.data);
      setHasSearched(true);
    },
    onError: (error: any) => {
      setBooking(null);
      setHasSearched(true);
      toaster.create({
        type: "error",
        title: "Booking not found",
        description:
          error?.response?.data?.message ||
          "This booking code is invalid or has expired.",
      });
    },
  });

  const tokenLookupMutation = useMutation({
    mutationFn: (linkToken: string) => getBookingByTokenFn(linkToken),
    onSuccess: (response) => {
      setBooking(response.data);
    },
    onError: () => {
      toaster.create({
        type: "error",
        title: "This link has expired",
        description:
          "Please enter your booking code and email address to open your booking.",
      });
    },
  });

  // Opened from the booking email: load the booking straight away
  useEffect(() => {
    if (token) tokenLookupMutation.mutate(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const updateReceiptMutation = useMutation({
    mutationFn: (receiptUrl: string) => {
      if (!booking) throw new Error("No booking loaded");
      return updateBookingReceiptFn(booking.accessCode, {
        email: booking.guestInfo.email,
        receiptUrl,
      });
    },
    onSuccess: (response) => {
      setBooking(response.data);
      toaster.create({
        type: "success",
        title: "Receipt updated",
        description: "Your payment receipt has been updated successfully.",
      });
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Failed to update receipt",
        description: error?.response?.data?.message || "Please try again.",
      });
    },
  });

  const formik = useFormik({
    initialValues: {
      accessCode: prefillCode,
      email: "",
    },
    enableReinitialize: true,
    validationSchema: verifyBookingValidationSchema,
    onSubmit: (values) => {
      lookupMutation.mutate(values);
    },
  });

  const totalWeightKg = booking
    ? gramsToKg(
        booking.cartItems.reduce(
          (sum, item) => sum + (item.weight || 0) * item.quantity,
          0,
        ),
      )
    : 0;

  const handleContinueToCheckout = () => {
    if (!booking) return;
    const availableItems = booking.cartItems.filter(
      (item) => !item.unavailable,
    );
    if (availableItems.length === 0) {
      toaster.create({
        type: "error",
        title: "No products available",
        description:
          "The products in this booking are no longer available. Please add a product to continue.",
      });
      return;
    }
    saveBookingSession({
      id: booking.id,
      guestInfo: booking.guestInfo,
      cartItems: availableItems,
      manageToken: booking.manageToken,
    });
    router.push(`/guest-checkout?bookingId=${booking.id}`);
  };

  const handleReceiptFileSelect = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
        description: "Please upload a JPG, PNG, WEBP or PDF file.",
      });
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      toaster.create({
        type: "error",
        title: "File too large",
        description: "Receipt must be under 1MB.",
      });
      return;
    }

    try {
      setIsUploadingReceipt(true);
      const receiptUrl = await uploadFileToBackend(file, "receipts", true);
      updateReceiptMutation.mutate(receiptUrl);
    } catch (error) {
      toaster.create({
        type: "error",
        title: "Receipt upload failed",
        description: "Failed to upload receipt. Please try again.",
      });
    } finally {
      setIsUploadingReceipt(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const sale = booking?.sale;
  const isConverted = booking?.status === "CONVERTED" && !!sale;
  const canEditReceipt =
    isConverted && sale?.paymentMethod === "DIRECT_TRANSFER" && sale?.status === "BOOKED";

  return (
    <SectionWrapper bg={"white"}>
      <Stack width={"full"} justify={"center"} align={"center"} my={12}>
        <Stack gap={8} width={"full"} maxWidth={{ base: "full", md: "663px" }}>
          {!booking && (
            <Box width={"full"}>
              <Image
                src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/verifyBooking.png"
                width={"full"}
                height={{ base: "auto", md: "316px" }}
                objectFit={"cover"}
              />
            </Box>
          )}

          {!booking && tokenLookupMutation.isPending && (
            <Text
              color={"#575757"}
              fontSize={{ base: "14px", md: "16px" }}
              textAlign="center"
            >
              Opening your booking...
            </Text>
          )}

          {!booking && !tokenLookupMutation.isPending && (
            <Stack gap={4}>
              <Text color={"#575757"} fontSize={{ base: "14px", md: "16px" }}>
                Enter the booking code we emailed you, along with the email
                address you used, to view your saved cart, add more products, or
                complete your order (choose delivery, pay by{" "}
                <Strong>Bank transfer</Strong>, and upload your receipt). A
                booking code stays valid for 7 days.
              </Text>

              <form onSubmit={formik.handleSubmit} noValidate>
                <Stack gap={4}>
                  <CustomInput
                    fieldRootProps={{
                      invalid:
                        formik.touched.accessCode && !!formik.errors.accessCode,
                    }}
                    formErrorMessage={formik.errors.accessCode}
                    required
                    label="Booking Code"
                    inputProps={{
                      placeholder: "Enter booking code",
                      ...formik.getFieldProps("accessCode"),
                    }}
                  />
                  <CustomInput
                    fieldRootProps={{
                      invalid: formik.touched.email && !!formik.errors.email,
                    }}
                    formErrorMessage={formik.errors.email}
                    required
                    label="Email Address"
                    inputProps={{
                      type: "email",
                      placeholder: "Enter the email used for this booking",
                      ...formik.getFieldProps("email"),
                    }}
                  />
                  <Button
                    type="submit"
                    bg={"primary"}
                    color={"white"}
                    borderRadius={"3xl"}
                    size="lg"
                    loading={lookupMutation.isPending}
                    loadingText="Verifying..."
                  >
                    Verify Code
                  </Button>
                </Stack>
              </form>

              {hasSearched && !booking && (
                <Box
                  p={4}
                  bg="orange.50"
                  border="1px solid"
                  borderColor="orange.200"
                  borderRadius="xl"
                >
                  <Text fontSize="sm" color="orange.700" textAlign="center">
                    We couldn&apos;t find a booking with that code and email.
                    It may be invalid or expired.
                  </Text>
                </Box>
              )}
            </Stack>
          )}

          {booking && (
            <Box
              p={6}
              border="1px solid"
              borderColor="gray.200"
              borderRadius="xl"
            >
              <VStack gap={6} align="stretch">
                <HStack justify="space-between" flexWrap="wrap">
                  <VStack align="start" gap={1}>
                    <Text fontSize="xl" fontWeight="bold">
                      {isConverted
                        ? `Order ${sale?.orderNumber}`
                        : `Booking ${booking.accessCode}`}
                    </Text>
                    <Text fontSize="sm" color="#575757">
                      {isConverted
                        ? "Submitted via Bank transfer"
                        : `Expires ${new Date(
                            booking.expiresAt,
                          ).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}`}
                    </Text>
                  </VStack>
                  <Badge
                    colorScheme={
                      isConverted
                        ? orderStatusColor[sale?.status || ""] || "gray"
                        : "green"
                    }
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="sm"
                  >
                    {isConverted ? sale?.status : "ACTIVE"}
                  </Badge>
                </HStack>

                <Separator />

                <Box>
                  <Text fontSize="lg" fontWeight="bold" mb={4}>
                    Your Items
                  </Text>
                  <Stack separator={<Separator />} gap={0}>
                    {booking.cartItems.map((item, index) => (
                      <HStack key={index} justify="space-between" py={3}>
                        <HStack gap={3}>
                          {item.images?.[0] && (
                            <Image
                              src={item.images[0]}
                              alt={item.name}
                              boxSize="48px"
                              objectFit="cover"
                              borderRadius="md"
                            />
                          )}
                          <Box>
                            <Text fontWeight={600} fontSize="14px">
                              {item.unavailable
                                ? "No longer available"
                                : item.name || item.stockId}
                            </Text>
                            <Text fontSize="xs" color="#575757">
                              {item.unavailable
                                ? "This product was removed from the store and won't be included at checkout"
                                : `Qty: ${item.quantity}`}
                            </Text>
                          </Box>
                        </HStack>
                        <Text fontWeight={500}>
                          {item.price
                            ? formatPrice(item.price * item.quantity)
                            : "-"}
                        </Text>
                      </HStack>
                    ))}
                  </Stack>
                  <HStack justify="space-between" mt={3}>
                    <Text fontWeight={600}>Total Weight:</Text>
                    <Text>{totalWeightKg} kg</Text>
                  </HStack>
                </Box>

                <Separator />

                <Box>
                  <Text fontSize="lg" fontWeight="bold" mb={4}>
                    Your Information
                  </Text>
                  <Stack gap={2}>
                    <HStack justify="space-between">
                      <Text fontWeight="600">Name:</Text>
                      <Text>
                        {booking.guestInfo.firstName}{" "}
                        {booking.guestInfo.lastName}
                      </Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text fontWeight="600">Email:</Text>
                      <Text>{booking.guestInfo.email}</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text fontWeight="600">Phone:</Text>
                      <Text>{booking.guestInfo.phoneNumber}</Text>
                    </HStack>
                  </Stack>
                </Box>

                {isConverted ? (
                  <>
                    <Separator />
                    <Box>
                      <Text fontSize="lg" fontWeight="bold" mb={4}>
                        Order Status
                      </Text>
                      <Stack gap={2}>
                        <HStack justify="space-between">
                          <Text fontWeight="600">Amount:</Text>
                          <Text>
                            {sale?.currency}{" "}
                            {sale?.amount?.toLocaleString()}
                          </Text>
                        </HStack>
                        <HStack justify="space-between">
                          <Text fontWeight="600">Payment Method:</Text>
                          <Text>
                            {sale?.paymentMethod === "DIRECT_TRANSFER"
                              ? "Bank Transfer"
                              : sale?.paymentMethod}
                          </Text>
                        </HStack>
                      </Stack>

                      {sale?.status === "BOOKED" && (
                        <Text fontSize="sm" color="#575757" mt={3}>
                          Your order is awaiting confirmation. You can still
                          update your payment receipt below until it&apos;s
                          confirmed.
                        </Text>
                      )}
                      {sale?.status === "SUCCESSFUL" && (
                        <Text fontSize="sm" color="green.600" mt={3}>
                          Your order has been confirmed. Thank you for
                          shopping with us!
                        </Text>
                      )}
                      {sale?.status === "CANCELLED" && (
                        <Text fontSize="sm" color="red.600" mt={3}>
                          This order was cancelled. Please contact support if
                          you have questions.
                        </Text>
                      )}
                    </Box>

                    {canEditReceipt && (
                      <>
                        <Separator />
                        <Box>
                          <Text fontSize="lg" fontWeight="bold" mb={2}>
                            Payment Receipt
                          </Text>
                          <Text fontSize="sm" color="#575757" mb={3}>
                            {sale?.receiptUrl
                              ? "You've already uploaded a receipt. Upload a new one below to replace it."
                              : "Upload your payment receipt so we can confirm your order."}
                          </Text>
                          {sale?.receiptUrl && (
                            <Text fontSize="sm" mb={3}>
                              <a
                                href={sale.receiptUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: "var(--chakra-colors-primary)" }}
                              >
                                View current receipt
                              </a>
                            </Text>
                          )}
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/webp,application/pdf"
                            style={{ display: "none" }}
                            onChange={handleReceiptFileSelect}
                          />
                          <Button
                            variant="outline"
                            borderRadius="3xl"
                            loading={
                              isUploadingReceipt ||
                              updateReceiptMutation.isPending
                            }
                            loadingText="Uploading..."
                            onClick={() => fileInputRef.current?.click()}
                          >
                            {sale?.receiptUrl
                              ? "Upload New Receipt"
                              : "Upload Receipt"}
                          </Button>
                        </Box>
                      </>
                    )}
                  </>
                ) : (
                  <Text fontSize="sm" color="#575757">
                    Kindly note that completing checkout from here follows the{" "}
                    <Strong>Bank transfer</Strong> order method. If you choose
                    bank transfer, you&apos;ll be able to upload your payment
                    receipt as the final step.
                  </Text>
                )}

                <HStack gap={4} justify="center" flexWrap="wrap">
                  <Button
                    variant="outline"
                    borderRadius="3xl"
                    onClick={() => {
                      setBooking(null);
                      setHasSearched(false);
                      formik.resetForm();
                    }}
                  >
                    Search Another Booking
                  </Button>
                  {!isConverted && (
                    <>
                      <Button
                        variant="outline"
                        borderRadius="3xl"
                        onClick={() => setIsAddProductsOpen(true)}
                      >
                        Add More Products
                      </Button>
                      <Button
                        bg="primary"
                        color="white"
                        borderRadius="3xl"
                        onClick={handleContinueToCheckout}
                      >
                        Continue to Checkout
                      </Button>
                    </>
                  )}
                </HStack>
              </VStack>
            </Box>
          )}
        </Stack>
      </Stack>

      {booking && !isConverted && (
        <AddBookingProductModal
          isOpen={isAddProductsOpen}
          onOpenChange={setIsAddProductsOpen}
          accessCode={booking.accessCode}
          email={booking.guestInfo.email}
          cartItems={booking.cartItems}
          onAdded={(updated) => setBooking(updated)}
        />
      )}
    </SectionWrapper>
  );
};

export default VerifyBookingSection;
