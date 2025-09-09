"use client";

import OrderStatusTracker from "@/components/account/orderStatus";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { useAuth } from "@/features/auth/useAuth";
import { trackOrderFn } from "@/features/orders/orderApi";
import { gramsToKg } from "@/utils/constants";
import { IProductQueryParams } from "@/utils/types";
import {
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  Image,
  Stack,
  Table,
  Text,
  Tabs,
  Link,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import React, { useState } from "react";
import NextLink from "next/link";

type Props = {};

type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED";

const TrackOrderSection = (props: Props) => {
  const [searchQuery, setSearchQuery] = useState("");
  const { isAuthenticated } = useAuth();

  const {
    data: myOrders,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["track-order", searchQuery],
    queryFn: () => {
      const query: IProductQueryParams = {
        page: 1,
        limit: 1,
        reference: searchQuery,
        paymentStatus: "SUCCESSFUL",
      };
      return trackOrderFn(query);
    },
    enabled: false,
  });

  const order = myOrders?.data?.data?.[0];

  return (
    <SectionWrapper bg={"white"}>
      <Stack width={"full"} justify={"center"} align={"center"} my={12}>
        <Stack gap={12} maxWidth={{ base: "full", md: "663px" }}>
          <Box width={"full"}>
            <Image
              src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/trackOrder.png"
              width={"full"}
              height={{ base: "auto", md: "316px" }}
              objectFit={"cover"}
            />
          </Box>

          {/* Order Tracking Tabs */}
          <Tabs.Root defaultValue="registered" width="full">
            <Box display="flex" justifyContent="center">
              <Tabs.List>
                <Tabs.Trigger value="registered">
                  Registered User Orders
                </Tabs.Trigger>
                <Tabs.Trigger value="guest">Guest Orders</Tabs.Trigger>
              </Tabs.List>
            </Box>

            <Tabs.Content value="registered">
              <Stack gap={6} mt={6}>
                <Text textAlign="center" color="#575757">
                  Track orders placed with your registered account
                </Text>

                <HStack>
                  <CustomInput
                    inputProps={{
                      placeholder: "Enter order number",
                      onChange: (e) => setSearchQuery(e.target.value),
                    }}
                  />
                  <Button
                    onClick={() => refetch()}
                    loading={isLoading}
                    bg={"primary"}
                    color={"white"}
                    borderRadius={"3xl"}
                  >
                    Track Order
                  </Button>
                </HStack>
              </Stack>
            </Tabs.Content>

            <Tabs.Content value="guest">
              <Stack gap={6} mt={6} align="center">
                <Text textAlign="center" color="#575757">
                  Track orders placed without an account using your order
                  reference and email
                </Text>

                <NextLink href="/track-guest-order" passHref>
                  <Button
                    bg="primary"
                    color="white"
                    borderRadius="3xl"
                    size="lg"
                  >
                    Track Guest Order
                  </Button>
                </NextLink>
              </Stack>
            </Tabs.Content>
          </Tabs.Root>
          {/* {myOrders?.data?.pagination.total! > 0 && (
            <OrderStatusTracker
              status={myOrders?.data?.data?.[0]!?.shippingStatus as OrderStatus}
            />
          )} */}

          {myOrders?.data?.pagination.total! > 0 ? (
            order?.shippingStatus === "DELIVERED" ||
            order?.shippingStatus === "SHIPPED" ? (
              // <Stack gap={4}>
              //   <Flex
              //     direction={{ base: "column-reverse", sm: "row" }}
              //     justify={"space-between"}
              //     border={"1px solid rgba(135, 135, 135, 0.3)"}
              //     borderRadius={"3xl"}
              //     gap={4}
              //     p={4}
              //   >
              //     <Stack>
              //       {order?.dispatchTrackingNumber && (
              //         <HStack>
              //           <Text fontSize="sm">Tracking Number:</Text>
              //           <Text
              //             fontSize="sm"
              //             fontWeight={600}
              //           >{`${order?.dispatchTrackingNumber}`}</Text>
              //         </HStack>
              //       )}
              //       <HStack>
              //         <Text fontSize="sm">Customer Name:</Text>
              //         <Text
              //           fontSize="sm"
              //           fontWeight={600}
              //         >{`${order?.customer?.lastName} ${order?.customer?.firstName}`}</Text>
              //       </HStack>
              //       <HStack align={"flex-start"}>
              //         <Text fontSize="sm" flexShrink={0}>
              //           Shipping Address:
              //         </Text>
              //         <Text
              //           fontSize="sm"
              //           fontWeight={600}
              //         >{`${order?.deliveryAddress?.address}, ${order?.deliveryAddress?.city}, ${order?.deliveryAddress?.state}, ${order?.deliveryAddress?.country}`}</Text>
              //       </HStack>
              //       <HStack>
              //         <Text fontSize="sm">Order Status:</Text>
              //         <Badge
              //           ml={2}
              //           colorPalette={
              //             order?.shippingStatus === "DELIVERED"
              //               ? "green"
              //               : order?.shippingStatus == "SHIPPED"
              //               ? "blue"
              //               : "yellow"
              //           }
              //         >
              //           {order?.shippingStatus}
              //         </Badge>
              //       </HStack>
              //       <HStack>
              //         <Text fontSize="sm">Order Date:</Text>
              //         <Text fontSize="sm" fontWeight={600}>
              //           {moment(order?.createdAt).format("Do MMMM YYYY h:mm A")}{" "}
              //         </Text>
              //       </HStack>
              //       <HStack>
              //         <Text fontSize="sm">Order Value:</Text>
              //         <Text fontSize="sm" fontWeight={600}>
              //           ₦{order?.amount?.toLocaleString()}
              //         </Text>
              //       </HStack>
              //       <HStack>
              //         <Text fontSize="sm">Shipping Fee:</Text>
              //         <Text fontSize="sm" fontWeight={600}>
              //           ₦{order?.deliveryAmount?.toLocaleString()}
              //         </Text>
              //       </HStack>
              //       <HStack>
              //         <Text fontSize="sm" fontWeight={600}>
              //           Total Paid (+VAT):
              //         </Text>
              //         <Text fontSize="md" fontWeight={700}>
              //           ₦{order?.totalAmount?.toLocaleString()}
              //         </Text>
              //       </HStack>
              //     </Stack>

              //     <Stack>
              //       <Text
              //         color={"primary"}
              //         // textAlign={"center"}
              //         fontSize={"14px"}
              //         fontWeight={600}
              //       >
              //         Dispatch Evidence
              //       </Text>
              //       <Image
              //         src={order?.dispatchImageUrl as string}
              //         width={"150px"}
              //         height={"150px"}
              //         borderRadius={"md"}
              //         objectFit={"cover"}
              //         border={"1px solid rgba(135, 135, 135, 0.3)"}
              //       />
              //     </Stack>
              //     {!!order?.dispatchNote && (
              //       <HStack>
              //         <Text fontSize="sm">Note:</Text>
              //         <Text fontSize="sm" fontWeight={600}>
              //           {order?.dispatchNote}
              //         </Text>
              //       </HStack>
              //     )}
              //   </Flex>

              //   <Table.ScrollArea borderWidth="1px" borderRadius={"2xl"}>
              //     <Table.Root size="sm" variant="outline" showColumnBorder>
              //       <Table.Header>
              //         <Table.Row>
              //           <Table.ColumnHeader
              //             p={2}
              //             fontSize={"14px"}
              //             fontWeight={600}
              //             textTransform={"uppercase"}
              //           >
              //             Product
              //           </Table.ColumnHeader>
              //           <Table.ColumnHeader
              //             p={2}
              //             fontSize={"14px"}
              //             fontWeight={600}
              //             textTransform={"uppercase"}
              //           >
              //             Category
              //           </Table.ColumnHeader>
              //           <Table.ColumnHeader
              //             p={2}
              //             fontSize={"14px"}
              //             fontWeight={600}
              //             textTransform={"uppercase"}
              //           >
              //             Qty
              //           </Table.ColumnHeader>
              //           <Table.ColumnHeader
              //             p={2}
              //             fontSize={"14px"}
              //             fontWeight={600}
              //             textTransform={"uppercase"}
              //           >
              //             Amount (NGN)
              //           </Table.ColumnHeader>
              //           <Table.ColumnHeader
              //             p={2}
              //             fontSize={"14px"}
              //             fontWeight={600}
              //             textTransform={"uppercase"}
              //           >
              //             Weight (kg)
              //           </Table.ColumnHeader>
              //         </Table.Row>
              //       </Table.Header>
              //       <Table.Body>
              //         {order?.stocks?.map((item) => (
              //           <Table.Row key={item?.id}>
              //             <Table.Cell gap={2}>
              //               <Image
              //                 src={item?.images[0] as string}
              //                 alt={item?.name}
              //                 width={"50px"}
              //                 height={"50px"}
              //                 borderRadius={"md"}
              //                 objectFit={"cover"}
              //               />
              //               {item.name}
              //             </Table.Cell>
              //             <Table.Cell>{}</Table.Cell>
              //             <Table.Cell>{item?.quantity}</Table.Cell>
              //             <Table.Cell>
              //               ₦{item?.price?.toLocaleString()}
              //             </Table.Cell>
              //             <Table.Cell>{gramsToKg(item?.weight)}</Table.Cell>
              //           </Table.Row>
              //         ))}
              //       </Table.Body>
              //     </Table.Root>
              //   </Table.ScrollArea>
              // </Stack>
              <Stack gap={4}>
                <Flex
                  direction={{ base: "column-reverse", sm: "row" }}
                  justify={"space-between"}
                  border={"1px solid rgba(135, 135, 135, 0.3)"}
                  borderRadius={"3xl"}
                  gap={4}
                  p={4}
                >
                  <Stack>
                    {isAuthenticated && order?.dispatchTrackingNumber && (
                      <HStack>
                        <Text fontSize="sm">Tracking Number:</Text>
                        <Text fontSize="sm" fontWeight={600}>
                          {order?.dispatchTrackingNumber}
                        </Text>
                      </HStack>
                    )}

                    <HStack>
                      <Text fontSize="sm">Customer Name:</Text>
                      <Text fontSize="sm" fontWeight={600}>
                        {isAuthenticated
                          ? `${order?.customer?.lastName} ${order?.customer?.firstName}`
                          : "**** *******"}
                      </Text>
                    </HStack>

                    <HStack align={"flex-start"}>
                      <Text fontSize="sm" flexShrink={0}>
                        Shipping Address:
                      </Text>
                      <Text fontSize="sm" fontWeight={600}>
                        {isAuthenticated
                          ? `${order?.deliveryAddress?.address}, ${order?.deliveryAddress?.city}, ${order?.deliveryAddress?.state}, ${order?.deliveryAddress?.country}`
                          : "******, ****, ****, ******"}
                      </Text>
                    </HStack>

                    <HStack>
                      <Text fontSize="sm">Order Status:</Text>
                      <Badge
                        ml={2}
                        colorPalette={
                          order?.shippingStatus === "DELIVERED"
                            ? "green"
                            : order?.shippingStatus == "SHIPPED"
                            ? "blue"
                            : "yellow"
                        }
                      >
                        {order?.shippingStatus}
                      </Badge>
                    </HStack>

                    <HStack>
                      <Text fontSize="sm">Order Date:</Text>
                      <Text fontSize="sm" fontWeight={600}>
                        {moment(order?.createdAt).format("Do MMMM YYYY h:mm A")}
                      </Text>
                    </HStack>

                    {isAuthenticated && (
                      <>
                        <HStack>
                          <Text fontSize="sm">Order Value:</Text>
                          <Text fontSize="sm" fontWeight={600}>
                            ₦{order?.amount?.toLocaleString()}
                          </Text>
                        </HStack>
                        <HStack>
                          <Text fontSize="sm">Shipping Fee:</Text>
                          <Text fontSize="sm" fontWeight={600}>
                            ₦{order?.deliveryAmount?.toLocaleString()}
                          </Text>
                        </HStack>
                        <HStack>
                          <Text fontSize="sm" fontWeight={600}>
                            Total Paid (+VAT):
                          </Text>
                          <Text fontSize="md" fontWeight={700}>
                            ₦{order?.totalAmount?.toLocaleString()}
                          </Text>
                        </HStack>
                      </>
                    )}
                  </Stack>

                  {isAuthenticated && (
                    <Stack>
                      <Text
                        color={"primary"}
                        fontSize={"14px"}
                        fontWeight={600}
                      >
                        Dispatch Evidence
                      </Text>
                      <Image
                        src={order?.dispatchImageUrl as string}
                        width={"150px"}
                        height={"150px"}
                        borderRadius={"md"}
                        objectFit={"cover"}
                        border={"1px solid rgba(135, 135, 135, 0.3)"}
                      />
                    </Stack>
                  )}

                  {isAuthenticated && !!order?.dispatchNote && (
                    <HStack>
                      <Text fontSize="sm">Note:</Text>
                      <Text fontSize="sm" fontWeight={600}>
                        {order?.dispatchNote}
                      </Text>
                    </HStack>
                  )}
                </Flex>

                <Table.ScrollArea borderWidth="1px" borderRadius={"2xl"}>
                  <Table.Root size="sm" variant="outline" showColumnBorder>
                    <Table.Header>
                      <Table.Row>
                        <Table.ColumnHeader
                          p={2}
                          fontSize={"14px"}
                          fontWeight={600}
                          textTransform={"uppercase"}
                        >
                          Product
                        </Table.ColumnHeader>
                        {isAuthenticated && (
                          <Table.ColumnHeader
                            p={2}
                            fontSize={"14px"}
                            fontWeight={600}
                            textTransform={"uppercase"}
                          >
                            Category
                          </Table.ColumnHeader>
                        )}
                        <Table.ColumnHeader
                          p={2}
                          fontSize={"14px"}
                          fontWeight={600}
                          textTransform={"uppercase"}
                        >
                          Qty
                        </Table.ColumnHeader>
                        {isAuthenticated && (
                          <Table.ColumnHeader
                            p={2}
                            fontSize={"14px"}
                            fontWeight={600}
                            textTransform={"uppercase"}
                          >
                            Amount (NGN)
                          </Table.ColumnHeader>
                        )}
                        <Table.ColumnHeader
                          p={2}
                          fontSize={"14px"}
                          fontWeight={600}
                          textTransform={"uppercase"}
                        >
                          Weight (kg)
                        </Table.ColumnHeader>
                      </Table.Row>
                    </Table.Header>
                    <Table.Body>
                      {order?.stocks?.map((item) => (
                        <Table.Row key={item?.id}>
                          <Table.Cell gap={2}>
                            <Image
                              src={item?.images[0] as string}
                              alt={item?.name}
                              width={"50px"}
                              height={"50px"}
                              borderRadius={"md"}
                              objectFit={"cover"}
                            />
                            {item.name}
                          </Table.Cell>
                          {isAuthenticated && (
                            <Table.Cell>{/* Category data */}</Table.Cell>
                          )}
                          <Table.Cell>{item?.quantity}</Table.Cell>
                          {isAuthenticated && (
                            <Table.Cell>
                              ₦{item?.price?.toLocaleString()}
                            </Table.Cell>
                          )}
                          <Table.Cell>{gramsToKg(item?.weight)}</Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table.Root>
                </Table.ScrollArea>
              </Stack>
            ) : (
              <OrderStatusTracker
                status={
                  myOrders?.data?.data?.[0]!?.shippingStatus as OrderStatus
                }
              />
            )
          ) : null}
        </Stack>
      </Stack>
    </SectionWrapper>
  );
};

export default TrackOrderSection;
