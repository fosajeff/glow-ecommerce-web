"use client";

import AuthWrapper from "@/components/auth";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Button,
  Checkbox,
  Heading,
  HStack,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { Suspense } from "react";
import { HiOutlineCheck } from "react-icons/hi";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { toaster } from "@/components/ui/toaster";
import { signinFn } from "@/features/auth/authApi";
import { setAccessToken, setRefreshToken } from "@/utils/token";
import { useDispatch } from "react-redux";
import { authLogin } from "@/features/auth/authSlice";
import Link from "next/link";
import LoadingItem from "@/components/shared/loadingItem";
import ProgressLink from "@/components/shared/progressLink";

interface ISignin {
  email: string;
  password: string;
}

// Create a separate component for the form to use with Suspense
const SignInForm = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const schema = Yup.object().shape({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const formik = useFormik<ISignin>({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: ISignin) => {
      signinMutation.mutate(values);
    },
  });

  const signinMutation = useMutation({
    mutationFn: (userData: any) => signinFn(userData),
    onSuccess: (response) => {
      formik.resetForm();

      // Handle both nested and flat token structures for backward compatibility
      let accessToken = response?.data?.auth?.access?.token;
      let refreshToken = response?.data?.auth?.refresh?.token;

      // Fallback to old flat structure
      if (!accessToken) {
        accessToken = response?.data?.token;
      }

      if (accessToken) {
        setAccessToken(accessToken);
      }

      if (refreshToken) {
        setRefreshToken(refreshToken);
      }

      dispatch(authLogin(response?.data));
      router.push(redirect);
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Login failed",
        description: error?.response?.data?.message,
      });
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate aria-label="Sign In Form">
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
            "aria-label": "Email Address",
            type: "email",
            required: true,
            ...formik.getFieldProps("email"),
          }}
        />
        <CustomInput
          fieldRootProps={{
            invalid: formik.touched.password && !!formik.errors.password,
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

        <HStack justify={"space-between"}>
          <Checkbox.Root
            colorPalette={"green"}
            size={"sm"}
            aria-label="Remember me"
          >
            <Checkbox.HiddenInput />
            <Checkbox.Control
              _checked={{
                bg: "primary",
                borderColor: "primary",
                color: "white",
              }}
            >
              <HiOutlineCheck />
            </Checkbox.Control>
            <Checkbox.Label
              fontSize={"16px"}
              fontWeight={400}
              color={"#575757"}
            >
              Remember me
            </Checkbox.Label>
          </Checkbox.Root>

          <ProgressLink href="/forgot-password">
            <Text
              focusRing={"none"}
              border={"none"}
              color={"primary"}
              rel="nofollow"
            >
              Forgot Password?
            </Text>
          </ProgressLink>
        </HStack>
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
          loading={signinMutation.isPending}
          loadingText="Signing in..."
        >
          Sign in
        </Button>
      </Stack>
    </form>
  );
};

const SignInSection = () => {
  return (
    <SectionWrapper bg="white">
      <AuthWrapper>
        <Stack spaceY={2} width={"full"} py={6}>
          <Stack>
            <Heading
              as={"h1"}
              fontWeight={400}
              textAlign={"center"}
              fontSize={"32px"}
              color={"#1E1E1E"}
              fontFamily={"var(--font-dm-serif-display)"}
            >
              Welcome Back!
            </Heading>
            <Text textAlign={"center"} fontSize={"14px"} color={"#575757"}>
              Sign in to your account to get our complete experience
            </Text>
            <Separator />
          </Stack>

          <Suspense fallback={<LoadingItem>Loading...</LoadingItem>}>
            <SignInForm />
          </Suspense>

          <HStack justify={"center"}>
            <Text fontSize={"14px"} color={"#575757"}>
              Don't have an account?
            </Text>
            <ProgressLink href="/signup">
              <Text focusRing={"none"} border={"none"} color={"primary"}>
                Sign up
              </Text>
            </ProgressLink>
          </HStack>
        </Stack>
      </AuthWrapper>
    </SectionWrapper>
  );
};

export default SignInSection;
