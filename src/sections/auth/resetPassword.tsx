"use client";

import AuthWrapper from "@/components/auth";
import { CustomInput } from "@/components/shared/inputs";
import PasswordChecklist from "@/components/shared/passwordChecklist";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Button,
  Flex,
  Heading,
  HStack,
  Link,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { Suspense, useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { toaster } from "@/components/ui/toaster";
import { passwordChecklist } from "@/utils/constants";
import { MessageDialog } from "@/components/shared/dialog";
import { resetPasswordFn } from "@/features/auth/authApi";
import NextLink from "next/link";
import LoadingItem from "@/components/shared/loadingItem";
import ProgressLink from "@/components/shared/progressLink";

interface IResetPassword {
  password: string;
  confirmPassword: string;
}

const ResetPasswordContent = () => {
  const [isSuccessful, setIsSuccessful] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const router = useRouter();

  const schema = Yup.object().shape({
    password: Yup.string().required("Password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password")
      .oneOf([Yup.ref("password")], "Password mismatch"),
  });

  const formik = useFormik<IResetPassword>({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IResetPassword) => {
      resetPasswordMutation.mutate({
        token: token,
        password: values.password,
      });
    },
  });

  const isPasswordValid = passwordChecklist.every((check) =>
    check.validate(formik.values.password)
  );

  const resetPasswordMutation = useMutation({
    mutationFn: (userData: any) => resetPasswordFn(userData),
    onSuccess: () => {
      setIsSuccessful(true);
      formik.resetForm();
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Password reset failed",
        description: error?.response?.data?.message,
      });
    },
  });

  return (
    <>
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
                Reset Password
              </Heading>
              <Text textAlign={"center"} fontSize={"14px"} color={"#575757"}>
                Enter a new password to regain access to your account
              </Text>
              <Separator />
            </Stack>
            <form onSubmit={formik.handleSubmit} noValidate>
              <Stack gap={4}>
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
                    required: true,
                    ...formik.getFieldProps("confirmPassword"),
                  }}
                />

                <PasswordChecklist password={formik.values.password} />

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
                  disabled={!isPasswordValid}
                  loading={resetPasswordMutation.isPending}
                  loadingText="Reseting password..."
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
      </SectionWrapper>

      {/* Success dialog */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={setIsSuccessful}
        title="Check Email"
        size="md"
        type="success"
        closeOnInteractOutside={false}
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Your password has been successfully reset. You can now sign in with
            your new password.
          </Text>
          <ProgressLink href="/signin">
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
    </>
  );
};

const ResetPasswordSection = () => {
  return (
    <Suspense
      fallback={
        <>
          <LoadingItem>Please wait...</LoadingItem>
        </>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
};

export default ResetPasswordSection;
