"use client";

import AuthWrapper from "@/components/auth";
import { CustomInput } from "@/components/shared/inputs";
import PasswordChecklist from "@/components/shared/passwordChecklist";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Separator,
  Stack,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import React, { useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { toaster } from "@/components/ui/toaster";
import { passwordChecklist } from "@/utils/constants";
import { MessageDialog } from "@/components/shared/dialog";
import { forgotPasswordFn, signupFn } from "@/features/auth/authApi";
import ProgressLink from "@/components/shared/progressLink";
import { isValidPhoneNumber } from "libphonenumber-js";
import { set } from "nprogress";

interface ISignup {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  socialMediaUrl: string;
}

const SignupSection = () => {
  const [isSuccessful, setIsSuccessful] = useState(false);
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [isForgotSuccessful, setIsForgotSuccessful] = useState(false);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const schema = Yup.object().shape({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
    // phoneNumber: Yup.string().required("Phone Number is required"),
    phoneNumber: Yup.string()
      .required("Phone Number is required")
      .test("is-valid-phone", "Enter a valid phone number", (value) => {
        if (!value) return false;
        if (value.startsWith("+")) {
          return isValidPhoneNumber(value);
        }
        return isValidPhoneNumber(value, "NG");
      }),
    socialMediaUrl: Yup.string().required("Social media is required"),
    password: Yup.string().required("Password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password")
      .oneOf([Yup.ref("password")], "Password mismatch"),
  });

  const formik = useFormik<ISignup>({
    initialValues: {
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
      email: "",
      phoneNumber: "",
      socialMediaUrl: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: ISignup) => {
      signupMutation.mutate(values);
    },
  });

  const isPasswordValid = passwordChecklist.every((check) =>
    check.validate(formik.values.password)
  );

  const signupMutation = useMutation({
    mutationFn: (userData: any) => signupFn(userData),
    onSuccess: () => {
      setIsSuccessful(true);
      // formik.resetForm();
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Creating account failed",
        description: error?.response?.data?.message,
      });

      if (error?.response?.data?.message == "Email already exists") {
        setIsExistingUser(true);
      }
    },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: (userData: any) => forgotPasswordFn(userData),
    onSuccess: () => {
      setIsForgotSuccessful(true);
      setIsExistingUser(false);
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Forgot password failed",
        description: error?.response?.data?.message,
      });
    },
  });

  return (
    <>
      <SectionWrapper bg="white">
        <AuthWrapper>
          <Stack spaceY={2} width={"full"} py={8}>
            <Stack>
              <Heading
                as={"h1"}
                fontWeight={400}
                textAlign={"center"}
                fontSize={"32px"}
                color={"#1E1E1E"}
                fontFamily={"var(--font-dm-serif-display)"}
              >
                Let’s get you set!
              </Heading>
              <Text textAlign={"center"} fontSize={"14px"} color={"#575757"}>
                Fill in the following information to create an account
              </Text>
              <Separator />
            </Stack>
            <form onSubmit={formik.handleSubmit} noValidate>
              <Stack gap={4}>
                <Flex gap={4} direction={{ base: "column", lg: "row" }}>
                  <CustomInput
                    fieldRootProps={{
                      invalid:
                        formik.touched.firstName && !!formik.errors.firstName,
                    }}
                    formErrorMessage={formik.errors.firstName}
                    required
                    label="First Name"
                    inputProps={{
                      placeholder: "Enter your first name",
                      "aria-label": "First Name",
                      required: true,
                      ...formik.getFieldProps("firstName"),
                    }}
                  />
                  <CustomInput
                    fieldRootProps={{
                      invalid:
                        formik.touched.lastName && !!formik.errors.lastName,
                    }}
                    formErrorMessage={formik.errors.lastName}
                    required
                    label="Last Name"
                    inputProps={{
                      placeholder: "Enter your last name",
                      "aria-label": "Last Name",
                      required: true,
                      ...formik.getFieldProps("lastName"),
                    }}
                  />
                </Flex>
                <Flex gap={4} direction={{ base: "column", lg: "row" }}>
                  <CustomInput
                    fieldRootProps={{
                      invalid: formik.touched.email && !!formik.errors.email,
                    }}
                    formErrorMessage={formik.errors.email}
                    required
                    label="Email"
                    inputProps={{
                      placeholder: "Enter your email address",
                      type: "email",
                      "aria-label": "Email Address",
                      required: true,
                      ...formik.getFieldProps("email"),
                    }}
                  />
                  <CustomInput
                    fieldRootProps={{
                      invalid:
                        formik.touched.phoneNumber &&
                        !!formik.errors.phoneNumber,
                    }}
                    formErrorMessage={formik.errors.phoneNumber}
                    required
                    label="Phone Number"
                    inputProps={{
                      placeholder: "Enter your phone number",
                      type: "tel",
                      "aria-label": "Phone Number",
                      required: true,
                      ...formik.getFieldProps("phoneNumber"),
                    }}
                  />
                </Flex>

                <Flex gap={4} direction={{ base: "column", lg: "row" }}>
                  <CustomInput
                    fieldRootProps={{
                      invalid:
                        formik.touched.password && !!formik.errors.password,
                    }}
                    formErrorMessage={formik.errors.password}
                    required
                    label="Password"
                    inputProps={{
                      placeholder: "Enter your password",
                      type: "password",
                      "aria-label": "Password",
                      required: true,
                      ...formik.getFieldProps("password"),
                    }}
                  />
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
                      "aria-label": "Confirm Password",
                      required: true,
                      ...formik.getFieldProps("confirmPassword"),
                    }}
                  />
                </Flex>
                <Flex gap={4} direction={{ base: "column", lg: "row" }}>
                  <Box flex={1}>
                    <CustomInput
                      // fieldRootProps={{
                      //   invalid:
                      //     formik.touched.confirmPassword &&
                      //     !!formik.errors.confirmPassword,
                      // }}
                      // formErrorMessage={formik.errors.confirmPassword}
                      required
                      label="Social Media Handle"
                      inputProps={{
                        placeholder: "Enter your handle",
                        "aria-label": "Social Media",
                        // required: true,
                        ...formik.getFieldProps("socialMediaUrl"),
                      }}
                    />
                  </Box>
                  <Box flex={1}>
                    <PasswordChecklist
                      password={formik.values.password}
                      size={isMobile ? "md" : "sm"}
                    />
                  </Box>
                </Flex>

                <Button
                  flex={1}
                  borderRadius={"20px"}
                  color={"white"}
                  bg={"primary"}
                  fontSize={{ base: "14px", sm: "16px" }}
                  fontWeight={600}
                  py={2.5}
                  // border={"1px solid #1E1E1E4D"}
                  type="submit"
                  disabled={!isPasswordValid}
                  loading={signupMutation.isPending}
                  loadingText="Signing up..."
                >
                  Sign up
                </Button>
              </Stack>
            </form>
            <HStack justify={"center"}>
              <Text fontSize={"14px"} color={"#575757"}>
                Already have an account?
              </Text>
              <ProgressLink href="/signin">
                <Text
                  focusRing={"none"}
                  border={"none"}
                  color={"primary"}
                  rel="nofollow"
                >
                  Sign in
                </Text>
              </ProgressLink>
            </HStack>
          </Stack>
        </AuthWrapper>
      </SectionWrapper>

      {/* Success dialog */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={setIsSuccessful}
        title="Check Email"
        size="md"
        type="congrats"
        closeOnInteractOutside={false}
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            We have sent a link to your email{" "}
            <Text as={"span"} fontWeight={600} color={"primary"}>
              "{formik.values.email}"
            </Text>
            . Please click on the link to complete signup
          </Text>

          <ProgressLink href={"/signin"}>
            <Button
              width={"full"}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
            >
              Sign in
            </Button>
          </ProgressLink>
        </Stack>
      </MessageDialog>

      {/* Forgot password dialog */}
      <MessageDialog
        isOpen={isExistingUser}
        onOpenChange={setIsExistingUser}
        title="Welcome Back!"
        size="md"
        type="loading"
        closeOnInteractOutside={true}
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Looks like you've shopped with us before and your email is already
            registered 💚 Just reset your password to continue.
          </Text>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Click below and check your email.
          </Text>

          <Button
            width={"full"}
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
            color={"white"}
            bg={"primary"}
            loading={forgotPasswordMutation.isPending}
            loadingText="Please wait..."
            onClick={() =>
              forgotPasswordMutation.mutate({ email: formik.values.email })
            }
          >
            Forgot Password
          </Button>
        </Stack>
      </MessageDialog>

      <MessageDialog
        isOpen={isForgotSuccessful}
        onOpenChange={setIsForgotSuccessful}
        title="Check Email"
        size="md"
        type="congrats"
        closeOnInteractOutside={false}
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            A reset link is on its way! Follow the instructions in your email to
            update your password!
          </Text>
        </Stack>
      </MessageDialog>
    </>
  );
};

export default SignupSection;
