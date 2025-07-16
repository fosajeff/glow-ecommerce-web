"use client";

import AuthWrapper from "@/components/auth";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Button,
  Heading,
  HStack,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { toaster } from "@/components/ui/toaster";
import { forgotPasswordFn } from "@/features/auth/authApi";
import Link from "next/link";
import { MessageDialog } from "@/components/shared/dialog";
import ProgressLink from "@/components/shared/progressLink";

interface IForgotPassword {
  email: string;
}

const ForgotPasswordSection = () => {
  const [isSuccessful, setIsSuccessful] = useState(false);
  const router = useRouter();

  const schema = Yup.object().shape({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
  });

  const formik = useFormik<IForgotPassword>({
    initialValues: {
      email: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IForgotPassword) => {
      forgotPasswordMutation.mutate(values);
    },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: (userData: any) => forgotPasswordFn(userData),
    onSuccess: () => {
      setIsSuccessful(true);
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
    <SectionWrapper bg="white">
      <AuthWrapper>
        <Stack spaceY={2} width={"full"} py={6}>
          <Stack>
            <Heading
              fontWeight={400}
              textAlign={"center"}
              fontSize={"32px"}
              color={"#1E1E1E"}
              fontFamily={"var(--font-dm-serif-display)"}
            >
              Forgot Password
            </Heading>
            <Text textAlign={"center"} fontSize={"14px"} color={"#575757"}>
              Don’t worry — it happens! Enter your email to reset your password
            </Text>
            <Separator />
          </Stack>

          <form onSubmit={formik.handleSubmit} noValidate>
            <Stack gap={4}>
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
                  required: true,
                  ...formik.getFieldProps("email"),
                }}
              />

              <Button
                flex={1}
                borderRadius={"20px"}
                color={"white"}
                bg={"primary"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
                py={2.5}
                border={"1px solid #1E1E1E4D"}
                type="submit"
                loading={forgotPasswordMutation.isPending}
                loadingText="Please wait..."
              >
                Continue
              </Button>
            </Stack>
          </form>
          <HStack justify={"center"}>
            <Text fontSize={"14px"} color={"#575757"}>
              Already have an account?
            </Text>
            <ProgressLink href="/signin">
              <Text focusRing={"none"} border={"none"} color={"primary"}>
                Sign in
              </Text>
            </ProgressLink>
          </HStack>
        </Stack>
      </AuthWrapper>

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
            A reset link is on its way! Follow the instructions in your email to
            update your password!
          </Text>
        </Stack>
      </MessageDialog>
    </SectionWrapper>
  );
};

export default ForgotPasswordSection;
