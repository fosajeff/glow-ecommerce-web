"use client";

import OrderStatusTracker from "@/components/account/orderStatus";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { getMyOrdersFn } from "@/features/orders/orderApi";
import { IProductQueryParams } from "@/utils/types";
import { Box, Button, HStack, Image, Stack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";

type Props = {};

type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED";

const TrackOrderSection = (props: Props) => {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: myOrders,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["order", searchQuery],
    queryFn: () => {
      const query: IProductQueryParams = {
        page: 1,
        limit: 1,
        orderNumber: searchQuery,
        paymentStatus: "SUCCESSFUL",
      };
      return getMyOrdersFn(query);
    },
    enabled: false,
  });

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
          {myOrders?.data?.pagination.total! > 0 && (
            <OrderStatusTracker
              status={myOrders?.data?.data?.[0]!?.shippingStatus as OrderStatus}
            />
          )}
        </Stack>
      </Stack>
    </SectionWrapper>
  );
};

export default TrackOrderSection;
