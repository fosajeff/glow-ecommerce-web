"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Stack,
  Text,
  VStack,
  HStack,
  Badge,
  Separator,
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { trackGuestOrderFn } from "@/features/cart/guestCheckoutApi";
import { CustomInput } from "@/components/shared/inputs";
import { toaster } from "@/components/ui/toaster";

interface GuestOrder {
  id: string;
  reference: string;
  order_number: string;
  status: string;
  shipping_status: string;
  amount: number;
  currency: string;
  created_at: string;
  guest_info: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    streetAddress: string;
    city: string;
    state: string;
    country: string;
  };
}

const trackOrderValidationSchema = Yup.object().shape({
  reference: Yup.string().required("Order reference is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email address is required"),
});

const TrackGuestOrderPage = () => {
  const [orderData, setOrderData] = useState<GuestOrder | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const trackOrderMutation = useMutation({
    mutationFn: ({ reference, email }: { reference: string; email: string }) =>
      trackGuestOrderFn(reference, email),
    onSuccess: (response) => {
      const orders = response.data?.data || [];
      if (orders.length > 0) {
        // Map the API response to match our interface
        const mappedOrder = {
          ...orders[0],
          guest_info: {
            firstName: orders[0].guest_info.firstname,
            lastName: orders[0].guest_info.lastname,
            email: orders[0].guest_info.email,
            phoneNumber: orders[0].guest_info.phone,
            streetAddress: orders[0].guest_info.address,
            city: orders[0].guest_info.city,
            state: orders[0].guest_info.state,
            country: orders[0].guest_info.country,
          },
        };
        setOrderData(mappedOrder);
        setHasSearched(true);
        toaster.create({
          type: "success",
          title: "Order found!",
          description: "Your order details are displayed below.",
        });
      } else {
        setOrderData(null);
        setHasSearched(true);
        toaster.create({
          type: "error",
          title: "Order not found",
          description: "Please check your reference and email address.",
        });
      }
    },
    onError: (error: any) => {
      setOrderData(null);
      setHasSearched(true);
      toaster.create({
        type: "error",
        title: "Search failed",
        description: error?.response?.data?.message || "Failed to track order",
      });
    },
  });

  const formik = useFormik({
    initialValues: {
      reference: "",
      email: "",
    },
    validationSchema: trackOrderValidationSchema,
    onSubmit: (values) => {
      trackOrderMutation.mutate(values);
    },
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "yellow";
      case "successful":
      case "paid":
        return "green";
      case "failed":
        return "red";
      default:
        return "gray";
    }
  };

  const getShippingStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "yellow";
      case "processing":
        return "blue";
      case "shipped":
      case "dispatched":
        return "purple";
      case "delivered":
        return "green";
      default:
        return "gray";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Box maxW="800px" mx="auto" px={{ base: 4, md: 6 }} py={8}>
      {/* Header */}
      <VStack gap={4} mb={8} textAlign="center">
        <Text fontSize="3xl" fontWeight="bold" color="#1E1E1E">
          Track Guest Order
        </Text>
        <Text fontSize="lg" color="#575757">
          Enter your order reference and email to track your order
        </Text>
      </VStack>

      {/* Search Form */}
      <Box
        p={6}
        mb={8}
        border="1px solid"
        borderColor="gray.200"
        borderRadius="xl"
      >
        <form onSubmit={formik.handleSubmit}>
          <Stack gap={4}>
            <CustomInput
              fieldRootProps={{
                invalid: formik.touched.reference && !!formik.errors.reference,
              }}
              formErrorMessage={formik.errors.reference}
              required
              label="Order Reference"
              inputProps={{
                placeholder: "Enter your order reference (e.g., REF123456)",
                ...formik.getFieldProps("reference"),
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
                placeholder: "Enter the email used for the order",
                ...formik.getFieldProps("email"),
              }}
            />

            <Button
              type="submit"
              bg="primary"
              color="white"
              borderRadius="3xl"
              size="lg"
              width="full"
              loading={trackOrderMutation.isPending}
              loadingText="Searching..."
            >
              Track Order
            </Button>
          </Stack>
        </form>
      </Box>

      {/* Order Results */}
      {hasSearched && !orderData && (
        <Box
          p={6}
          bg="orange.50"
          border="1px solid"
          borderColor="orange.200"
          borderRadius="3xl"
        >
          <VStack gap={2} align="center">
            <Text fontWeight={600} color="orange.700" fontSize="lg">
              Order not found!
            </Text>
            <Text fontSize="sm" color="orange.600" textAlign="center">
              We couldn't find an order with that reference and email. Please
              check your details and try again.
            </Text>
          </VStack>
        </Box>
      )}

      {orderData && (
        <Box p={6} border="1px solid" borderColor="gray.200" borderRadius="xl">
          <VStack gap={6} align="stretch">
            {/* Order Header */}
            <HStack justify="space-between" flexWrap="wrap">
              <VStack align="start" gap={1}>
                <Text fontSize="xl" fontWeight="bold">
                  Order #{orderData.order_number}
                </Text>
                <Text fontSize="sm" color="#575757">
                  Reference: {orderData.reference}
                </Text>
              </VStack>
              <VStack align="end" gap={1}>
                <Badge
                  colorScheme={getStatusColor(orderData.status)}
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize="sm"
                >
                  {orderData.status.toUpperCase()}
                </Badge>
                <Badge
                  colorScheme={getShippingStatusColor(
                    orderData.shipping_status
                  )}
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize="sm"
                >
                  {orderData.shipping_status.toUpperCase()}
                </Badge>
              </VStack>
            </HStack>

            <Separator />

            {/* Order Details */}
            <Stack gap={4}>
              <HStack justify="space-between">
                <Text fontWeight="600">Order Amount:</Text>
                <Text fontSize="lg" fontWeight="bold" color="primary">
                  {orderData.currency} {orderData.amount?.toLocaleString()}
                </Text>
              </HStack>

              <HStack justify="space-between">
                <Text fontWeight="600">Order Date:</Text>
                <Text>{formatDate(orderData.created_at)}</Text>
              </HStack>
            </Stack>

            <Separator />

            {/* Customer Information */}
            <Box>
              <Text fontSize="lg" fontWeight="bold" mb={4}>
                Customer Information
              </Text>
              <Stack gap={2}>
                <HStack justify="space-between">
                  <Text fontWeight="600">Name:</Text>
                  <Text>
                    {orderData.guest_info.firstName}{" "}
                    {orderData.guest_info.lastName}
                  </Text>
                </HStack>
                <HStack justify="space-between">
                  <Text fontWeight="600">Email:</Text>
                  <Text>{orderData.guest_info.email}</Text>
                </HStack>
                <HStack justify="space-between">
                  <Text fontWeight="600">Phone:</Text>
                  <Text>{orderData.guest_info.phoneNumber}</Text>
                </HStack>
              </Stack>
            </Box>

            <Separator />

            {/* Shipping Address */}
            <Box>
              <Text fontSize="lg" fontWeight="bold" mb={4}>
                Shipping Address
              </Text>
              <Text color="#575757">
                {orderData.guest_info.streetAddress}
                <br />
                {orderData.guest_info.city}, {orderData.guest_info.state}
                <br />
                {orderData.guest_info.country}
              </Text>
            </Box>

            {/* Order Status Information */}
            <Box bg="#F8F9FA" p={4} borderRadius="xl">
              <Text fontSize="md" fontWeight="600" mb={2}>
                Order Status Information
              </Text>
              {orderData.shipping_status === "PENDING" && (
                <Text fontSize="sm" color="#575757">
                  Your order has been received and is being processed. You will
                  receive an update once it's ready for shipping.
                </Text>
              )}
              {orderData.shipping_status === "PROCESSING" && (
                <Text fontSize="sm" color="#575757">
                  Your order is being prepared for shipment. We'll notify you
                  once it's dispatched.
                </Text>
              )}
              {orderData.shipping_status === "DISPATCHED" && (
                <Text fontSize="sm" color="#575757">
                  Your order has been dispatched and is on its way to you. You
                  should receive it soon.
                </Text>
              )}
              {orderData.shipping_status === "DELIVERED" && (
                <Text fontSize="sm" color="#575757">
                  Your order has been successfully delivered. Thank you for
                  shopping with us!
                </Text>
              )}
            </Box>

            {/* Action Buttons */}
            <HStack gap={4} justify="center" mt={6}>
              <Button
                variant="outline"
                borderRadius="3xl"
                onClick={() => {
                  setOrderData(null);
                  setHasSearched(false);
                  formik.resetForm();
                }}
              >
                Track Another Order
              </Button>
              {orderData.status === "SUCCESSFUL" && (
                <Button
                  bg="primary"
                  color="white"
                  borderRadius="3xl"
                  onClick={() => window.print()}
                >
                  Print Order Details
                </Button>
              )}
            </HStack>
          </VStack>
        </Box>
      )}
    </Box>
  );
};

export default TrackGuestOrderPage;
