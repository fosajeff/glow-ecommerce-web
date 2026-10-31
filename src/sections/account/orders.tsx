"use client";

import AccountMenu from "@/components/account/menu";
import OrderCard from "@/components/account/orderCard";
import { CustomDialog } from "@/components/shared/dialog";
import EmptyItem from "@/components/shared/emptyItem";
import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { CustomSelect } from "@/components/shared/select";
import { InputGroup } from "@/components/ui/input-group";
import { getMyOrdersFn } from "@/features/orders/orderApi";
import { IProductQueryParams } from "@/utils/types";
import {
  Box,
  Button,
  ButtonGroup,
  Flex,
  HStack,
  IconButton,
  Input,
  Pagination,
  Stack,
  Tabs,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

type Props = {};

const OrdersSection = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>("ONGOING");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setPage(1);
  };

  const {
    data: myOrders,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["orders", page, limit, activeTab, searchQuery],
    queryFn: () => {
      const query: IProductQueryParams =
        activeTab === "CANCELLED"
          ? { page, limit, paymentStatus: "CANCELLED" }
          : {
              page,
              limit,
              shippingStatus: activeTab as string,
              paymentStatus: "SUCCESSFUL",
            };

      if (searchQuery?.length >= 3) {
        query.stockName = searchQuery;
      }

      return getMyOrdersFn(query);
    },
  });

  // Ongoing also lists bank transfers awaiting confirmation (status BOOKED), above the paginated
  // orders on the first page. Once staff confirm one it becomes SUCCESSFUL and is listed as usual;
  // if it's rejected it becomes CANCELLED and moves to the Cancelled tab.
  const showBookedOrders = activeTab === "ONGOING" && page === 1;
  const { data: bookedOrders, isLoading: isLoadingBooked } = useQuery({
    queryKey: ["orders", "booked", searchQuery],
    queryFn: () => {
      const query: IProductQueryParams = {
        page: 1,
        limit: 50,
        paymentStatus: "BOOKED",
      };

      if (searchQuery?.length >= 3) {
        query.stockName = searchQuery;
      }

      return getMyOrdersFn(query);
    },
    enabled: showBookedOrders,
  });

  const visibleBookedOrders = showBookedOrders
    ? bookedOrders?.data?.data || []
    : [];
  const totalOrders = myOrders?.data?.pagination?.total || 0;
  const isLoadingOrders = isLoading || (showBookedOrders && isLoadingBooked);

  const tabTriggerStyles = {
    width: "full",
    fontSize: { base: "12px", sm: "14px" },
    fontWeight: 500,
    justifyContent: "center",
    border: {
      base: "1px solid #5757574D",
      _selected: "1px solid #97a97c",
    },
    borderRadius: "3xl",
    color: {
      base: "#575757",
      _selected: "#97a97c",
    },
    bg: {
      base: "transparent",
      _selected: "#e8f3e5",
    },
  };

  const handlePageChange = (page: number) => {
    setPage(page);
  };

  return (
    <SectionWrapper bg="white">
      <Flex
        gap={{ base: 6, sm: 8, md: 6, lg: 14, "2xl": 44 }}
        width={"full"}
        py={8}
        align={"flex-start"}
        direction={{ base: "column", sm: "column", md: "row" }}
      >
        <AccountMenu />
        <Stack width={"full"} spaceY={4}>
          <Tabs.Root
            defaultValue="PENDING"
            variant={"subtle"}
            value={activeTab}
            onValueChange={(e) => handleTabChange(e.value)}
            width={"full"}
          >
            <Flex
              width={"full"}
              justify={"space-between"}
              direction={{
                base: "column",
                sm: "column",
                md: "column",
                lg: "row",
              }}
              gap={{ base: 4, sm: 4, md: 2 }}
            >
              <Tabs.List
                gap={{ base: 2, sm: 4 }}
                justifyContent={"space-between"}
                border={"none"}
              >
                <Tabs.Trigger value="ONGOING" {...tabTriggerStyles}>
                  Ongoing
                </Tabs.Trigger>
                <Tabs.Trigger value="SHIPPED" {...tabTriggerStyles}>
                  Processed
                </Tabs.Trigger>
                <Tabs.Trigger value="DELIVERED" {...tabTriggerStyles}>
                  Completed
                </Tabs.Trigger>
                <Tabs.Trigger value="CANCELLED" {...tabTriggerStyles}>
                  Cancelled
                </Tabs.Trigger>
              </Tabs.List>
              {/* SEARCH */}
              <InputGroup
                endElement={<IoSearchOutline size={20} />}
                zIndex={999}
                width={{
                  base: "full",
                  sm: "full",
                  md: "full",
                  lg: "fit-content",
                }}
              >
                <Input
                  type="search"
                  placeholder="Search order ID or product name"
                  width={{
                    base: "full",
                    sm: "full",
                    md: "full",
                    lg: "280px",
                  }}
                  height={{ base: "40px", sm: "40px", md: "35px" }}
                  borderRadius={"20px"}
                  focusRingColor={"primary"}
                  borderColor={"#5757574D"}
                  _placeholder={{
                    color: "#9A9A9A",
                    fontSize: "14px",
                  }}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </InputGroup>
            </Flex>
            {/* Orders */}
            <Stack spaceY={4} width={"full"} mt={4}>
              {isLoadingOrders
                ? Array.from({ length: 6 }).map((_, index) => (
                    <Box
                      key={index}
                      height="160px"
                      bg="gray.100"
                      borderRadius="2xl"
                      aria-hidden="true"
                    />
                  ))
                : [...visibleBookedOrders, ...(myOrders?.data?.data || [])].map(
                    (order) => <OrderCard key={order.id} order={order} />
                  )}
              {isError && (
                <Stack align={"center"} py={5}>
                  <Text textAlign="center">
                    Failed to load orders. Please try again.
                  </Text>
                  <Button
                    borderRadius={"3xl"}
                    bgColor={"primary"}
                    width="fit-content"
                    onClick={() => refetch()}
                  >
                    Retry
                  </Button>
                </Stack>
              )}
            </Stack>
          </Tabs.Root>

          {totalOrders > 0 && (
            <VStack>
              <Pagination.Root
                count={totalOrders}
                pageSize={limit}
                page={page}
                onPageChange={(val) => handlePageChange(val.page)}
                aria-label="Product pagination"
              >
                <ButtonGroup variant="ghost" size="xs">
                  <Pagination.Context>
                    {({ pages }) =>
                      pages.map((page, index) =>
                        page.type === "page" ? (
                          <Pagination.Item key={index} {...page} asChild>
                            <IconButton
                              variant={{
                                base: "ghost",
                                _selected: "outline",
                              }}
                              borderRadius={"full"}
                              aria-label={`Page ${page.value}`}
                              bg={{
                                base: "transparent",
                                _selected: "secondary",
                              }}
                              borderColor={{
                                base: "#1E1E1E33",
                                _selected: "primary",
                              }}
                            >
                              {page.value}
                            </IconButton>
                          </Pagination.Item>
                        ) : (
                          <Pagination.Ellipsis
                            key={index}
                            index={index}
                            asChild
                          >
                            <IconButton
                              borderRadius={"full"}
                              variant="ghost"
                              aria-label="More pages"
                            >
                              ...
                            </IconButton>
                          </Pagination.Ellipsis>
                        )
                      )
                    }
                  </Pagination.Context>

                  <Pagination.PrevTrigger asChild>
                    <IconButton
                      aria-label="Previous page"
                      variant={"outline"}
                      size={"md"}
                      borderRadius={"full"}
                      // isDisabled={page === 1}
                    >
                      <LuChevronLeft />
                    </IconButton>
                  </Pagination.PrevTrigger>

                  <Pagination.NextTrigger asChild>
                    <IconButton
                      aria-label="Next page"
                      variant={"outline"}
                      size={"md"}
                      borderRadius={"full"}
                      borderColor={"#1E1E1E33"}
                      bg={{
                        base: "transparent",
                        _hover: "secondary",
                      }}
                      // isDisabled={filters?.page >= pagination.pages}
                    >
                      <LuChevronRight />
                    </IconButton>
                  </Pagination.NextTrigger>
                </ButtonGroup>
              </Pagination.Root>
            </VStack>
          )}
          {!isLoadingOrders &&
            totalOrders < 1 &&
            visibleBookedOrders.length < 1 &&
            !isError && (
              <EmptyItem>No order found!</EmptyItem>
            )}
        </Stack>
      </Flex>

      <CustomDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Shipping Information"
        size="lg"
        footer={
          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              color={"white"}
              bg={"primary"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              border={"1px solid #1E1E1E4D"}
              // onClick={() => setIsSuccessful(true)}
            >
              Proceed
            </Button>
          </HStack>
        }
      >
        <Stack spaceY={4}>
          <CustomInput
            label="First Name"
            inputProps={{
              placeholder: "Enter first name",
            }}
          />
          <CustomInput
            label="Last Name"
            inputProps={{
              placeholder: "Enter last name",
            }}
          />
          <CustomInput
            label="IG Handle"
            inputProps={{
              placeholder: "Enter instagram handle",
            }}
          />
          <CustomInput
            label="Email"
            inputProps={{
              type: "email",
              placeholder: "Enter email address",
            }}
          />
          <CustomInput
            label="Phone"
            inputProps={{
              type: "tel",
              placeholder: "080xxxxxxxx",
            }}
          />

          <Flex gap={6}>
            <CustomSelect
              options={[
                { value: "1", label: "Nigeria" },
                { value: "2", label: "Ghana" },
                { value: "3", label: "South Africa" },
              ]}
              label="Country"
              placeholder="Select country"
              searchPlaceholder="Search country..."
              // value={country}
              // onChange={(value) => setCountry(value)}
            />
            <CustomSelect
              options={[
                { value: "1", label: "Lagos" },
                { value: "2", label: "Accra" },
                { value: "3", label: "Dublin" },
              ]}
              label="State"
              placeholder="Select state"
              searchPlaceholder="Search state..."
              // value={country}
              // onChange={(value) => setCountry(value)}
            />
          </Flex>

          <Flex gap={6}>
            <CustomInput
              label="Town / City"
              inputProps={{
                placeholder: "Enter town or city",
              }}
            />
            <CustomInput
              label="ZIP Code"
              inputProps={{
                placeholder: "Enter ZIP code",
              }}
            />
          </Flex>
          <CustomTextArea
            label="Street Address"
            textAreaProps={{
              placeholder: "Enter detailed address",
              height: "100px",
            }}
          />
        </Stack>
      </CustomDialog>
    </SectionWrapper>
  );
};

export default OrdersSection;
