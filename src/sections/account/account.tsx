"use client";

import AccountMenu from "@/components/account/menu";
import { CustomDialog, MessageDialog } from "@/components/shared/dialog";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Button, Flex, HStack, Separator, Stack, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { IoMdSettings } from "react-icons/io";
import { MdDelete } from "react-icons/md";

type Props = {};

const AccountSection = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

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
        <Stack width={"full"} spaceY={{ base: 2, sm: 4 }}>
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={6}
            px={{ base: 3, sm: 5 }}
            py={{ base: 4, sm: 8 }}
            spaceY={4}
            width={"full"}
          >
            <Flex align={"center"} justify={"space-between"}>
              <Text
                fontSize={{ base: "16px", sm: "20px" }}
                lineHeight={{ base: "16px", sm: "24px" }}
                color={"#1E1E1E"}
                fontWeight={700}
              >
                Personal Information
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
              fontSize={{ base: "12px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              onClick={() => setIsChangePasswordOpen(true)}
              color={"primary"}
            >
              Change Password
              <IoMdSettings />
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "12px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              color={"#EE3B3B"}
              onClick={() => setIsDeleteAccountOpen(true)}
            >
              Delete Account
              <MdDelete />
            </Button>
          </HStack>
        </Stack>
      </Flex>

      {/* EDIT PERSONAL INFO */}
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

      {/* CHANGE PASSWORD */}
      <CustomDialog
        isOpen={isChangePasswordOpen}
        onOpenChange={setIsChangePasswordOpen}
        title="Change Password"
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
              onClick={() => setIsChangePasswordOpen(false)}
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
        <Stack spaceY={3} width={"full"}>
          <CustomInput
            label="Old Password"
            inputProps={{
              placeholder: "Enter your current password",
              type: "password",
            }}
          />
          <CustomInput
            label="New Password"
            inputProps={{
              placeholder: "Enter your new password",
              type: "password",
            }}
          />
          <Stack fontSize={"13px"} color={"#E53935"}>
            <Text>Must have a minimum of 8 characters</Text>
            <Text>Must contain numbers</Text>
            <Text>Must contain upper and lower case letters</Text>
          </Stack>
          <CustomInput
            label="Confirm Password"
            inputProps={{
              placeholder: "Confirm your new password",
              type: "password",
            }}
          />
        </Stack>
      </CustomDialog>

      {/* DELETE ACCOUNT */}
      <MessageDialog
        title="Delete Account?"
        type="none"
        isOpen={isDeleteAccountOpen}
        onOpenChange={() => setIsDeleteAccountOpen(true)}
      >
        <Stack spaceY={4}>
          <Text
            fontWeight={400}
            lineHeight={"24px"}
            fontSize={{ base: "14px", sm: "16px" }}
            textAlign={"center"}
            color={"#575757"}
          >
            Are you sure you want to delete your account, you will loose access
            to your account history and preferences.
          </Text>
          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              onClick={() => setIsDeleteAccountOpen(false)}
            >
              Cancel
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              color={"white"}
              bg={"#D3031C"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
            >
              Delete Account
            </Button>
          </HStack>
        </Stack>
      </MessageDialog>
    </SectionWrapper>
  );
};

export default AccountSection;
