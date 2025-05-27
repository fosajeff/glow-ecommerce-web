"use client";

import AccountMenu from "@/components/account/menu";
import { CartItem } from "@/components/cart/cartItem";
import { CustomDialog } from "@/components/shared/dialog";
import EmptyItem from "@/components/shared/emptyItem";
import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { CustomSelect } from "@/components/shared/select";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { Button, Flex, HStack, Skeleton, Stack } from "@chakra-ui/react";
import React, { useState } from "react";

const WishlistSection = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { wishlist, isLoading } = useWishlist();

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
          {isLoading
            ? Array.from(Array(2))?.map((_, idx) => (
                <Skeleton
                  key={idx}
                  height={"150px"}
                  width={"full"}
                  borderRadius={"3xl"}
                />
              ))
            : wishlist?.data?.data?.map((wishlist: any) => (
                <CartItem key={wishlist?.id} product={wishlist} isWishlist />
              ))}

          {!isLoading && wishlist?.data?.pagination?.total < 1 && (
            <EmptyItem>Your wishlist is empty!</EmptyItem>
          )}

          {/* <VStack>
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
          </VStack> */}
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

export default WishlistSection;
