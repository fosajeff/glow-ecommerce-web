"use client";

import { Suspense, useEffect, useState } from "react";
import { Button, Stack, Text, VStack } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { MessageDialog } from "@/components/shared/dialog";
import { useSearchParams, useRouter } from "next/navigation";
import { toaster } from "@/components/ui/toaster";
import LoadingItem from "@/components/shared/loadingItem";
import { verifyPayment } from "@/features/orders/orderApi";
import Link from "next/link";

// Wrap the main component in Suspense
const DashboardOrdersContent = () => {
  const [isSuccessful, setIsSuccessful] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const urlreference = searchParams.get("reference");
  const reference = urlreference?.split("?")[0];

  useEffect(() => {
    if (reference) {
      verifyTransaction.mutate({ reference });
    }
  }, [reference]);

  const verifyTransaction = useMutation({
    mutationFn: (data: { reference: string }) => verifyPayment(data),
    onSuccess: () => {
      setIsSuccessful(true);
    },
    onError: () => {
      setIsFailed(true);
    },
  });

  return (
    <>
      <VStack color="primary" height={"100vh"} justify={"center"}>
        <LoadingItem>Verifying payment, please wait...</LoadingItem>
      </VStack>

      {/* Success dialog */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={setIsSuccessful}
        title="Payment Successful"
        size="sm"
        type="success"
        closeOnInteractOutside={false}
        placement="center"
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Your payment was successful... Continue to track your order
            processes!
          </Text>
          <Link href={"/orders"}>
            <Button
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              focusRing={"none"}
            >
              View Orders
            </Button>
          </Link>
        </Stack>
      </MessageDialog>

      {/* Failed dialog */}
      <MessageDialog
        isOpen={isFailed}
        onOpenChange={setIsFailed}
        title="Payment Failed"
        size="sm"
        type="error"
        closeOnInteractOutside={false}
        placement="center"
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Payment failed! Please please go to your cart and complete your
            checkout.
          </Text>

          <Link href={"/cart"}>
            <Button
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              focusRing={"none"}
            >
              Cart
            </Button>
          </Link>
        </Stack>
      </MessageDialog>
    </>
  );
};

// Main exported component with Suspense boundary
const DashboardOrdersPage = () => {
  return (
    <Suspense
      fallback={
        <VStack color="primary" height={"100vh"} justify={"center"}>
          <LoadingItem>Verifying transaction, please wait...</LoadingItem>
        </VStack>
      }
    >
      <DashboardOrdersContent />
    </Suspense>
  );
};

export default DashboardOrdersPage;
