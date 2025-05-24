"use client";

import AuthWrapper from "@/components/auth";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Button,
  Checkbox,
  Heading,
  HStack,
  Link,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React from "react";
import { HiOutlineCheck } from "react-icons/hi";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { toaster } from "@/components/ui/toaster";
import { signinFn } from "@/features/auth/authApi";
import { setAccessToken } from "@/utils/token";
import { useDispatch } from "react-redux";
import { authLogin } from "@/features/auth/authSlice";

interface ISignin {
  email: string;
  password: string;
}

const SignInSection = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  // const searchParams = useSearchParams();
  // const redirect = searchParams.get("redirect") || "/";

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
      // console.log(values);
      signinMutation.mutate(values);
    },
  });

  const signinMutation = useMutation({
    mutationFn: (userData: any) => signinFn(userData),
    onSuccess: (response) => {
      formik.resetForm();
      setAccessToken(response?.data?.token);
      dispatch(authLogin(response?.data));
      router.push("/");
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
              Welcome Back!
            </Heading>
            <Text textAlign={"center"} fontSize={"14px"} color={"#575757"}>
              Sign in to your account to get our complete experience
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
                  required: true,
                  ...formik.getFieldProps("password"),
                }}
              />

              <HStack justify={"space-between"}>
                <Checkbox.Root
                  //  checked={checked}
                  //  onCheckedChange={(e) => setChecked(!!e.checked)}
                  colorPalette={"green"}
                  size={"sm"}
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
                <Link
                  href="/forgot-password"
                  focusRing={"none"}
                  border={"none"}
                  color={"primary"}
                >
                  Forgot Password?
                </Link>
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
          <HStack justify={"center"}>
            <Text fontSize={"14px"} color={"#575757"}>
              Don't have an account?
            </Text>
            <Link
              href="/signup"
              focusRing={"none"}
              border={"none"}
              color={"primary"}
            >
              Sign up
            </Link>
          </HStack>
        </Stack>
      </AuthWrapper>
    </SectionWrapper>
  );
};

export default SignInSection;
