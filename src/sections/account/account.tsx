"use client";

import AccountMenu from "@/components/account/menu";
import { CustomDialog, MessageDialog } from "@/components/shared/dialog";
import { CustomInput } from "@/components/shared/inputs";
import LoadingItem from "@/components/shared/loadingItem";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { changePasswordFn, getProfileFn } from "@/features/auth/authApi";
import {
  Button,
  Flex,
  HStack,
  Separator,
  Skeleton,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { IoMdSettings } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import * as Yup from "yup";
import { useFormik } from "formik";
import { passwordChecklist } from "@/utils/constants";
import { toaster } from "@/components/ui/toaster";
import PasswordChecklist from "@/components/shared/passwordChecklist";
import { getBestSellerProductsFn } from "@/features/product/productApi";

type Props = {};

interface IChangePassword {
  password: string;
  newPassword: string;
  confirmPassword: string;
}

const AccountSection = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isSuccessful, setIsSuccessful] = useState(false);

  const { data: profileData, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfileFn,
  });

  const schema = Yup.object().shape({
    password: Yup.string().required("Password is required"),
    newPassword: Yup.string().required("Password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password")
      .oneOf([Yup.ref("newPassword")], "Password mismatch"),
  });

  const formik = useFormik<IChangePassword>({
    initialValues: {
      password: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IChangePassword) => {
      changePasswordMutation.mutate(values);
    },
  });

  const isPasswordValid = passwordChecklist.every((check) =>
    check.validate(formik.values.newPassword)
  );

  const changePasswordMutation = useMutation({
    mutationFn: (data: any) => changePasswordFn(data),
    onSuccess: () => {
      setIsChangePasswordOpen(false);
      setIsSuccessful(true);
      formik.resetForm();
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Change password failed",
        description: error?.response?.data?.message,
      });
    },
  });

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

            {isLoading ? (
              <VStack width={"full"} gap={4}>
                <Skeleton height={"20px"} width={"full"} borderRadius={"lg"} />
                <Skeleton height={"20px"} width={"full"} borderRadius={"lg"} />
                <Skeleton height={"20px"} width={"full"} borderRadius={"lg"} />
                <Skeleton height={"20px"} width={"full"} borderRadius={"lg"} />
              </VStack>
            ) : (
              <Stack spaceY={3} separator={<Separator />}>
                <HStack justify={"space-between"}>
                  <Text
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    First Name:
                  </Text>
                  <Text
                    fontWeight={600}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    {profileData?.data?.firstName || ""}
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
                  <Text
                    fontWeight={600}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    {profileData?.data?.lastName}
                  </Text>
                </HStack>
                {/* <HStack justify={"space-between"}>
                  <Text
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    Display Name:
                  </Text>
                  <Text
                    fontWeight={600}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    {""}
                  </Text>
                </HStack> */}

                <HStack justify={"space-between"}>
                  <Text
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    Email:
                  </Text>
                  <Text
                    fontWeight={600}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    {profileData?.data?.email}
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
                  <Text
                    fontWeight={600}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    {profileData?.data?.phoneNumber}
                  </Text>
                </HStack>
              </Stack>
            )}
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
        size="sm"
      >
        <form onSubmit={formik.handleSubmit} noValidate>
          <Stack spaceY={3} width={"full"}>
            <CustomInput
              fieldRootProps={{
                invalid: formik.touched.password && !!formik.errors.password,
              }}
              formErrorMessage={formik.errors.password}
              required
              label="Old Password"
              inputProps={{
                placeholder: "Enter your current password",
                type: "password",
                required: true,
                ...formik.getFieldProps("password"),
              }}
            />
            <CustomInput
              fieldRootProps={{
                invalid:
                  formik.touched.newPassword && !!formik.errors.newPassword,
              }}
              formErrorMessage={formik.errors.newPassword}
              required
              label="New Password"
              inputProps={{
                placeholder: "Enter your new password",
                type: "password",
                required: true,
                ...formik.getFieldProps("newPassword"),
              }}
            />
            <PasswordChecklist password={formik.values.newPassword} />

            <CustomInput
              fieldRootProps={{
                invalid:
                  formik.touched.confirmPassword &&
                  !!formik.errors.confirmPassword,
              }}
              formErrorMessage={formik.errors.confirmPassword}
              required
              label="Confirm Password"
              inputProps={{
                placeholder: "Confirm your password",
                type: "password",
                required: true,
                ...formik.getFieldProps("confirmPassword"),
              }}
            />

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
                disabled={!isPasswordValid}
                loading={changePasswordMutation.isPending}
                loadingText="Changing..."
                type="submit"
              >
                Proceed
              </Button>
            </HStack>
          </Stack>
        </form>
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

      {/* Success dialog */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={setIsSuccessful}
        title="Password Changed"
        size="md"
        // closeOnInteractOutside={false}
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            You have successfully changed your password
          </Text>
          <Button
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
            onClick={() => setIsSuccessful(false)}
          >
            Done
          </Button>
        </Stack>
      </MessageDialog>
    </SectionWrapper>
  );
};

export default AccountSection;
