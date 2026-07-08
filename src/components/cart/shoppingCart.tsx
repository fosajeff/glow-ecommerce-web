"use client";

import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { IProduct } from "@/utils/types";
import {
  Box,
  Button,
  Flex,
  HStack,
  Image,
  Input,
  Skeleton,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";
import { toaster } from "@/components/ui/toaster";
import { useRouter } from "next/navigation";
import { MdDelete } from "react-icons/md";
import { CartItem } from "./cartItem";
// import { gramsToKg } from "@/utils/constants";
import { useCartRecalculate } from "@/features/cart/useCartRecalculate";
import useActiveDiscount from "@/features/discount/useActiveDiscount";
import { useCurrency } from "@/providers/CurrencyProvider";

type Props = {
  handleTabChange: (tab: string) => void;
};

const ShoppingCart = ({ handleTabChange }: Props) => {
  const { formatPrice } = useCurrency();
  const { clearCart, isClearing, cart, totalItems } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const activeDiscountContext = useActiveDiscount();

  // const cartQuery = useQuery({
  //   queryKey: ["cart"],
  //   queryFn: () => getCartsFn(),
  //   enabled: isAuthenticated,
  // });

  // Calculate total price
  const subTotalFeCalculated =
    cart?.reduce((sum: any, item: any) => {
      return (
        sum +
        (activeDiscountContext?.activeDiscount
          ? activeDiscountContext.getDiscountProductPrice(
              item?.stock?.price ?? 0,
            )
          : (item?.stock?.price ?? 0)) *
          item?.quantity
      );
    }, 0) ?? 0;
  // const totalWeightFeCalculated = cart?.reduce((sum: any, item: any) => {
  //   return sum + (item?.stock?.weight ?? 0) * item?.quantity;
  // }, 0);

  const { data: cartTotals, isFetching: isCartLoading } = useCartRecalculate();
  const subtotal = cartTotals?.data?.subtotal ?? subTotalFeCalculated ?? 0;
  // const totalWeight =
  //   cartTotals?.data?.totalWeight || totalWeightFeCalculated || 0;

  // Check if any cart item exceeds available stock
  const hasStockIssues = cart?.some((item: any) => {
    return item.quantity > (item.stock?.quantity || 0);
  });

  // Get items with stock issues for display
  const itemsWithStockIssues =
    cart
      ?.filter((item: any) => {
        return item.quantity > (item.stock?.quantity || 0);
      })
      .map((item: any) => ({
        name: item.stock?.name || item.stockName,
        cartQuantity: item.quantity,
        availableQuantity: item.stock?.quantity || 0,
      })) || [];

  return (
    <Stack
      mt={{ base: "15px", md: "40px" }}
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
        {/* Cart items */}

        <Stack width={"full"} gap={5}>
          <HStack justify={"start"} gap={0} spaceX={0} color={"primary"}>
            <Button
              fontSize={"16px"}
              color={"primary"}
              px={0}
              py={0}
              height={"fit-content"}
              variant={"ghost"}
              onClick={() => clearCart()}
              _hover={{}}
            >
              Clear cart
            </Button>

            {isClearing ? <Spinner color={"primary"} /> : <MdDelete />}
          </HStack>
          {cart?.map((product: IProduct) => (
            <CartItem key={product.id} product={product} />
          ))}
        </Stack>
        {/* )} */}

        {/* Summary */}
        <Stack
          border={"1px solid #1E1E1E4D"}
          borderRadius={"3xl"}
          gap={4}
          p={5}
          minWidth={{ base: "full", lg: "444px" }}
        >
          <Stack spaceY={1}>
            <Text
              color={"#1E1E1E"}
              fontWeight={700}
              fontSize={{ base: "14px", sm: "18px" }}
            >
              Summary
            </Text>
            {isCartLoading ? (
              Array.from(Array(1)).map((_, i) => (
                <HStack key={i} align={"flex-start"} gap="5">
                  <Skeleton height={5} width={5} borderRadius={"full"} />
                  <Stack flex="1" gap={4}>
                    <Skeleton height="4" width="40%" />
                    <Skeleton height="4" />
                  </Stack>
                </HStack>
              ))
            ) : (
              <>
                {/* <HStack justify={"space-between"}>
                  <Text
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    Total weight
                  </Text>
                  <Text
                    fontWeight={700}
                    color={"#97a97c"}
                    fontSize={{ base: "16px", sm: "18px" }}
                  >
                    {gramsToKg(totalWeight ?? 0)?.toLocaleString()} kg
                  </Text>
                </HStack> */}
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
                    {/* ₦{subtotal?.toLocaleString()} */}
                    {formatPrice(subtotal)}
                  </Text>
                </HStack>
              </>
            )}
            <Text
              fontWeight={500}
              color={"#d42d2d"}
              fontSize={{ base: "14px", sm: "16px" }}
            >
              Delivery fees not added yet
            </Text>
          </Stack>

          <Stack spaceY={2}>
            <Box mt={6} width={"full"} height={"1px"} bg={"#1E1E1E4D"} />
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
            <Stack spaceY={2}>
              {/* Stock validation warning */}
              {hasStockIssues && (
                <Box
                  bg="red.50"
                  border="1px solid"
                  borderColor="red.200"
                  borderRadius="lg"
                  p={3}
                  mb={2}
                >
                  <Text fontSize="sm" fontWeight={600} color="red.600" mb={2}>
                    ⚠️ Stock Availability Issues
                  </Text>
                  <Text fontSize="xs" color="red.500" mb={2}>
                    The following items in your cart exceed available stock:
                  </Text>
                  {itemsWithStockIssues.map(
                    (
                      item: {
                        name: string;
                        cartQuantity: number;
                        availableQuantity: number;
                      },
                      index: number,
                    ) => (
                      <Text key={index} fontSize="xs" color="red.500">
                        • {item.name}: {item.cartQuantity} in cart, only{" "}
                        {item.availableQuantity} available
                      </Text>
                    ),
                  )}
                  <Text fontSize="xs" color="red.500" mt={2}>
                    Please adjust quantities before checkout.
                  </Text>
                </Box>
              )}

              {isAuthenticated ? (
                <Button
                  borderRadius={"20px"}
                  color={"white"}
                  bg={hasStockIssues ? "gray.400" : "primary"}
                  fontSize={{ base: "14px", sm: "16px" }}
                  fontWeight={600}
                  onClick={() => {
                    if (hasStockIssues) {
                      toaster.create({
                        type: "error",
                        title: "Cannot checkout",
                        description:
                          "Please adjust cart quantities before checkout",
                      });
                      return;
                    }
                    window.location.href = "/cart?tab=shipping";
                  }}
                  disabled={hasStockIssues}
                  cursor={hasStockIssues ? "not-allowed" : "pointer"}
                  _hover={{
                    opacity: hasStockIssues ? 1 : 0.9,
                  }}
                >
                  Checkout ({totalItems})
                </Button>
              ) : (
                <>
                  <Button
                    borderRadius={"20px"}
                    color={"white"}
                    bg={hasStockIssues ? "gray.400" : "primary"}
                    fontSize={{ base: "14px", sm: "16px" }}
                    fontWeight={600}
                    onClick={() => {
                      if (hasStockIssues) {
                        toaster.create({
                          type: "error",
                          title: "Cannot checkout",
                          description:
                            "Please adjust cart quantities before checkout",
                        });
                        return;
                      }
                      router.push("/guest-checkout");
                    }}
                    disabled={hasStockIssues}
                    cursor={hasStockIssues ? "not-allowed" : "pointer"}
                    _hover={{
                      opacity: hasStockIssues ? 1 : 0.9,
                    }}
                  >
                    Checkout as Guest ({totalItems})
                  </Button>
                  <Button
                    borderRadius={"20px"}
                    color={hasStockIssues ? "gray.400" : "primary"}
                    bg={"transparent"}
                    border={"1px solid"}
                    borderColor={hasStockIssues ? "gray.400" : "primary"}
                    fontSize={{ base: "14px", sm: "16px" }}
                    fontWeight={600}
                    onClick={() => {
                      if (hasStockIssues) {
                        toaster.create({
                          type: "error",
                          title: "Cannot checkout",
                          description:
                            "Please adjust cart quantities before checkout",
                        });
                        return;
                      }
                      router.push(`/signin?redirect=/cart?tab=shipping`);
                    }}
                    disabled={hasStockIssues}
                    cursor={hasStockIssues ? "not-allowed" : "pointer"}
                    _hover={{
                      opacity: hasStockIssues ? 1 : 0.9,
                    }}
                  >
                    Sign In to Checkout
                  </Button>
                </>
              )}
            </Stack>

            <Stack mt={4} spaceY={2}>
              <HStack justify={"center"} gap={8}>
                <Image src="/master.svg" width={"89px"} height={"16px"} />
                <Image src="/visa.svg" width={"47px"} height={"16px"} />
                <Image src="/verve.svg" width={"46px"} height={"16px"} />
              </HStack>
              <Text
                textAlign={"center"}
                fontWeight={400}
                color={"#575757B2"}
                fontSize={"14px"}
              >
                Supports multiple payment methods
              </Text>
            </Stack>
          </Stack>
        </Stack>
      </Flex>
    </Stack>
  );
};

export default ShoppingCart;
