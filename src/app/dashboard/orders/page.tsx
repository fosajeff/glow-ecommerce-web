"use client";

import { Suspense, useEffect, useState } from "react";
import {
  Button,
  Heading,
  HStack,
  Image,
  Separator,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import LoadingItem from "@/components/shared/loadingItem";
import { verifyPayment } from "@/features/orders/orderApi";
import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";
import SectionWrapper from "@/components/shared/sectionWrapper";
import ProgressLink from "@/components/shared/progressLink";

// Wrap the main component in Suspense
const DashboardOrdersContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const queryClient = useQueryClient();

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
    onSuccess: (response) => {
      console.log("success", response);
      setIsLoading(false);
      // The paid items were removed from the cart server-side; refresh the header count
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => {
      setIsLoading(false);
    },
  });

  const orderData = verifyTransaction?.data?.data;

  const NavButtons = () => {
    return (
      <HStack width={"full"} gap={4}>
        <ProgressLink href={"/shop"} style={{ width: "100%" }}>
          <Button
            width={"full"}
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
          >
            Go to Shop
          </Button>
        </ProgressLink>
        <ProgressLink href={"/orders"} style={{ width: "100%" }}>
          <Button
            width={"full"}
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            bg={"primary"}
            color="#FFFFFF"
          >
            Go to Order
          </Button>
        </ProgressLink>
      </HStack>
    );
  };

  return (
    <>
      <Header />
      <SectionWrapper>
        <Stack width={"full"} justify={"center"} align={"center"} my={12}>
          {verifyTransaction.isPending || isLoading ? (
            <VStack color="primary" height={"50vh"} justify={"center"}>
              <LoadingItem>Verifying payment, please wait...</LoadingItem>
            </VStack>
          ) : verifyTransaction.isSuccess ? (
            <>
              <Stack spaceY={6} width={"full"} maxWidth={"600px"}>
                <VStack gap={0}>
                  <Heading
                    fontFamily={"var(--font-dm-serif-display)"}
                    fontSize={{ base: "20px", sm: "24px" }}
                    color={"#3E3E3E"}
                  >
                    Order Received
                  </Heading>
                  <Image
                    src="/done.gif"
                    alt="done"
                    width="155px"
                    height={"150px"}
                  />
                  <Text
                    textAlign={"center"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                    color={"#575757"}
                  >
                    We will email your tracking ID once it is available!
                  </Text>
                </VStack>

                <Stack spaceY={4} separator={<Separator />}>
                  <HStack justify={"space-between"}>
                    <Text
                      fontWeight={400}
                      color={"#575757"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Order Number:
                    </Text>
                    <Text
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {orderData?.orderNumber}
                    </Text>
                  </HStack>
                  <HStack justify={"space-between"}>
                    <Text
                      fontWeight={400}
                      color={"#575757"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Product(s):
                    </Text>
                    <Text
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {orderData?.stocks
                        ?.map((stock: any) => stock?.name)
                        ?.join(", ") || ""}
                    </Text>
                  </HStack>

                  <HStack justify={"space-between"}>
                    <Text
                      fontWeight={400}
                      color={"#575757"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Amount Paid:
                    </Text>
                    <Text
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                      maxWidth={"321px"}
                    >
                      ₦{orderData?.totalAmount?.toLocaleString() || 0}
                    </Text>
                  </HStack>
                </Stack>
                <Separator />
                {NavButtons()}
              </Stack>
            </>
          ) : verifyTransaction.isError ? (
            <>
              <Stack spaceY={6} width={"full"} maxWidth={"600px"}>
                <VStack gap={0}>
                  <Heading
                    fontFamily={"var(--font-dm-serif-display)"}
                    fontSize={{ base: "20px", sm: "24px" }}
                    color={"#575757"}
                  >
                    Payment Unsuccessful
                  </Heading>
                  <Image
                    src="/failed.gif"
                    alt="failed"
                    width="155px"
                    height={"150px"}
                  />
                  <Text
                    textAlign={"center"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                    color={"#575757"}
                  >
                    Unfortunately, we could not process your order at this time.
                  </Text>
                </VStack>

                <Separator />
                {NavButtons()}
              </Stack>
            </>
          ) : null}
        </Stack>
      </SectionWrapper>
      <Footer />

      {/* <MessageDialog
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
              width={"full"}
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
              width={"full"}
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
      </MessageDialog> */}
    </>
  );
};

// Main exported component with Suspense boundary
const DashboardOrdersPage = () => {
  return (
    <Suspense
      fallback={
        <>
          <Header />
          <VStack color="primary" height={"50vh"} justify={"center"}>
            <LoadingItem>Verifying transaction, please wait...</LoadingItem>
          </VStack>
          <Footer />
        </>
      }
    >
      <DashboardOrdersContent />
    </Suspense>
  );
};

export default DashboardOrdersPage;
