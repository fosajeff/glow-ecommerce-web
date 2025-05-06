"use client";

import AccountMenu from "@/components/account/menu";
import { CustomDialog } from "@/components/shared/dialog";
import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { CustomSelect } from "@/components/shared/select";
import { Button, Flex, HStack, Stack, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { GoPlus } from "react-icons/go";
import { MdDelete } from "react-icons/md";

type Props = {};

const AddressesSection = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <SectionWrapper bg="white">
      <Flex
        gap={{ base: 6, sm: 8, md: 6, lg: 14, "2xl": 44 }}
        direction={{ base: "column", sm: "column", md: "row" }}
        width={"full"}
        py={8}
        align={"flex-start"}
      >
        <AccountMenu />
        <Stack width={"full"} spaceY={4}>
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={6}
            px={{ base: 3, sm: 5 }}
            py={{ base: 4, sm: 8 }}
          >
            <HStack justify={"space-between"}>
              <Text
                color={"#1E1E1E"}
                fontWeight={700}
                fontSize={{ base: "16px", sm: "20px" }}
              >
                Default Address
              </Text>
              <Button
                borderRadius={"3xl"}
                px={6}
                color={"#1E1E1E"}
                fontWeight={600}
                variant={"outline"}
                fontSize={{ base: "12px", sm: "16px" }}
                onClick={() => setIsDialogOpen(true)}
              >
                Edit
              </Button>
            </HStack>
            <Flex justify={"space-between"}>
              <Stack>
                <HStack gap={6}>
                  <Text
                    fontWeight={500}
                    color={"#1E1E1E"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    Abimbola Baderin
                  </Text>
                  <Text
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    +234 08046735267
                  </Text>
                </HStack>

                <Text
                  maxWidth={"313px"}
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Lekki gardens horizon 2, meadow hall way. Eti Osa, Lagos
                  state, Nigeria, 105102
                </Text>
              </Stack>
            </Flex>
          </Stack>
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={6}
            px={{ base: 3, sm: 5 }}
            py={{ base: 4, sm: 8 }}
          >
            <HStack justify={"space-between"}>
              <Text
                color={"#1E1E1E"}
                fontWeight={700}
                fontSize={{ base: "16px", sm: "20px" }}
              >
                Address 1
              </Text>
              <Button
                borderRadius={"3xl"}
                px={6}
                color={"#EE3B3B"}
                fontWeight={600}
                variant={"outline"}
                fontSize={{ base: "12px", sm: "16px" }}
                onClick={() => setIsDialogOpen(true)}
              >
                Delete
                <MdDelete />
              </Button>
            </HStack>
            <Flex justify={"space-between"}>
              <Stack>
                <HStack gap={6}>
                  <Text
                    fontWeight={500}
                    color={"#1E1E1E"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    Abimbola Baderin
                  </Text>
                  <Text
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    +234 08046735267
                  </Text>
                </HStack>

                <Text
                  maxWidth={"313px"}
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Lekki gardens horizon 2, meadow hall way. Eti Osa, Lagos
                  state, Nigeria, 105102
                </Text>
              </Stack>
            </Flex>
          </Stack>
          <Button
            flex={1}
            borderRadius={"20px"}
            border={"1px solid #1E1E1E4D"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
            onClick={() => setIsDialogOpen(false)}
            color={"primary"}
            py={{ base: 2, sm: 3 }}
          >
            Add another address
            <GoPlus />
          </Button>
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

export default AddressesSection;
