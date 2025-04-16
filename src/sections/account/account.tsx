"use client";

import AccountMenu from "@/components/account/menu";
import { CustomDialog } from "@/components/shared/dialog";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Button, Flex, HStack, Separator, Stack, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { IoMdSettings } from "react-icons/io";
import { MdDelete } from "react-icons/md";

type Props = {};

const AccountSection = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <SectionWrapper bg="white">
      <Flex
        gap={{ base: 14, sm: 14, lg: 14, "2xl": 44 }}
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
            px={5}
            py={8}
            spaceY={4}
            width={"full"}
          >
            <Flex justify={"space-between"}>
              <Text
                fontSize={{ base: "20px", sm: "20px" }}
                color={"#1E1E1E"}
                fontWeight={700}
              >
                Personal Information
              </Text>
              <Button
                borderRadius={"xl"}
                px={6}
                color={"#1E1E1E"}
                fontWeight={600}
                variant={"outline"}
                onClick={() => setIsDialogOpen(true)}
              >
                Edit
              </Button>
            </Flex>

            <Stack spaceY={3} separator={<Separator />}>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  First Name:
                </Text>
                <Text fontWeight={600} fontSize={{ base: "14px", sm: "16px" }}>
                  Abimbola
                </Text>
              </HStack>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Last Name:
                </Text>
                <Text fontWeight={600} fontSize={{ base: "14px", sm: "16px" }}>
                  Baderin
                </Text>
              </HStack>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Display Name:
                </Text>
                <Text fontWeight={600} fontSize={{ base: "14px", sm: "16px" }}>
                  Bimbobae23
                </Text>
              </HStack>

              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Email:
                </Text>
                <Text fontWeight={600} fontSize={{ base: "14px", sm: "16px" }}>
                  Glowreejenny@gmail.com
                </Text>
              </HStack>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Phone:
                </Text>
                <Text fontWeight={600} fontSize={{ base: "14px", sm: "16px" }}>
                  08046735267
                </Text>
              </HStack>
            </Stack>
          </Stack>
          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              border={"1px solid #1E1E1E4D"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              color={"primary"}
            >
              Change Password
              <IoMdSettings />
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              color={"#EE3B3B"}
              //   onClick={() => setIsSuccessful(true)}
            >
              Delete Account
              <MdDelete />
            </Button>
          </HStack>
        </Stack>
      </Flex>

      <CustomDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Personal Information"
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
              //   onClick={() => setIsSuccessful(true)}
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
            label="Display Name"
            inputProps={{
              placeholder: "Enter display name",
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
        </Stack>
      </CustomDialog>
    </SectionWrapper>
  );
};

export default AccountSection;
