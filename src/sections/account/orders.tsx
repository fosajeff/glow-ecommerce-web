"use client";

import AccountMenu from "@/components/account/menu";
import OrderCard from "@/components/account/orderCard";
import { CustomDialog } from "@/components/shared/dialog";
import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { CustomSelect } from "@/components/shared/select";
import { InputGroup } from "@/components/ui/input-group";
import {
  Button,
  ButtonGroup,
  Flex,
  HStack,
  IconButton,
  Input,
  Pagination,
  Stack,
  Tabs,
  VStack,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

type Props = {};

const OrdersSection = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>("ongoing");
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const tabTriggerStyles = {
    width: "full",
    fontSize: "14px",
    fontWeight: 500,
    justifyContent: "center",
    border: {
      base: "1px solid #5757574D",
      _selected: "1px solid #3a6e3d",
    },
    borderRadius: "3xl",
    color: {
      base: "#575757",
      _selected: "#3a6e3d",
    },
    bg: {
      base: "transparent",
      _selected: "#e8f3e5",
    },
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
            defaultValue="ongoing"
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
                gap={4}
                justifyContent={"space-between"}
                border={"none"}
              >
                <Tabs.Trigger value="ongoing" {...tabTriggerStyles}>
                  Ongoing
                </Tabs.Trigger>
                <Tabs.Trigger value="completed" {...tabTriggerStyles}>
                  Completed
                </Tabs.Trigger>
                <Tabs.Trigger value="cancelled" {...tabTriggerStyles}>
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
                />
              </InputGroup>
            </Flex>
            <Tabs.Content value="ongoing">
              {/* Ongoing orders */}
              <Stack spaceY={4} width={"full"} mt={4}>
                <OrderCard
                  order={{
                    orderId: "309478563792858477",
                    date: "Jan 27, 2025",
                    orderItems: ["/product1.webp", "/product2.webp"],
                  }}
                />
              </Stack>
            </Tabs.Content>
            <Tabs.Content value="completed">
              {/* Shipping And Checkout */}
              completed
            </Tabs.Content>
            <Tabs.Content value="cancelled">
              {/* Order Confirmation */}
              cancelled
            </Tabs.Content>
          </Tabs.Root>

          <VStack>
            <Pagination.Root count={20} pageSize={5} defaultPage={1}>
              <ButtonGroup variant="ghost" size="xs">
                <Pagination.Context>
                  {({ pages }) =>
                    pages.map((page, index) =>
                      page.type === "page" ? (
                        <Pagination.Item key={index} {...page} asChild>
                          <IconButton
                            variant={{ base: "ghost", _selected: "outline" }}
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
                        <Pagination.Ellipsis key={index} index={index} asChild>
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
                  >
                    <LuChevronRight />
                  </IconButton>
                </Pagination.NextTrigger>
              </ButtonGroup>
            </Pagination.Root>
          </VStack>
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
