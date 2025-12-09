"use client";

import { subscribeNewsletterFn } from "@/features/others/otherApi";
import {
  Box,
  Button,
  Field,
  Flex,
  HStack,
  Image,
  Input,
  Link,
  Separator,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import React from "react";
import * as Yup from "yup";
import CurrencySwitcher from "../CurrencySwitcher";
import { toaster } from "../ui/toaster";
import ProgressLink from "./progressLink";
import SectionWrapper from "./sectionWrapper";

const Footer = () => {
  const schema = Yup.object().shape({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
  });

  const formik = useFormik<{ email: string }>({
    initialValues: {
      email: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: { email: string }) => {
      newsletterMutation.mutate(values);
    },
  });

  const newsletterMutation = useMutation({
    mutationFn: (data: { email: string }) => subscribeNewsletterFn(data),
    onSuccess: () => {
      toaster.create({
        type: "success",
        title: "Submitted successfully",
        description:
          "You have subscribed to our newsletter, We will keep you posted!",
        duration: 5000,
      });
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Subscription failed",
        description: error?.response?.data?.message,
      });
    },
  });
  return (
    <SectionWrapper bg="secondary">
      <Box width="full" overflowX="hidden">
        <Stack width="full" scaleY={4} py={4} px={{ base: 4, md: 0 }}>
          <Stack
            direction={{ base: "column", md: "row" }}
            justify={"space-between"}
            gap={{ base: 8, md: 2 }}
            pt={12}
            pb={8}
            width="full"
          >
            {/* SUBSCRIBE */}
            <Stack
              maxWidth={{ base: "full", md: "300px" }}
              spaceY={2}
              order={{ base: 3, md: 1 }}
              width={{ base: "full", md: "auto" }}
            >
              <form onSubmit={formik.handleSubmit} noValidate>
                <Stack width={"full"} spaceY={2}>
                  <Text
                    fontFamily={"var(--font-dm-serif-display)"}
                    fontWeight={"400"}
                    fontSize={"18px"}
                    color={"#1E1E1E"}
                    lineHeight={"24px"}
                  >
                    <Text
                      as={"span"}
                      fontFamily={"var(--font-dm-serif-display)"}
                      fontWeight={"400"}
                      fontSize={"18px"}
                      color={"primary"}
                      lineHeight={"24px"}
                    >
                      Subscribe to our newsletter
                    </Text>{" "}
                    and get updates and special offers straight to your email!
                  </Text>
                  <Field.Root
                    invalid={formik.touched.email && !!formik.errors.email}
                  >
                    <Input
                      type="text"
                      placeholder="Enter your email address"
                      width={"full"}
                      height={"44px"}
                      bg={"white"}
                      borderRadius={"20px"}
                      focusRingColor={
                        formik.touched.email && !!formik.errors.email
                          ? "red.500"
                          : "primary"
                      }
                      borderColor={
                        formik.touched.email && !!formik.errors.email
                          ? "red.500"
                          : "#5757574D"
                      }
                      _placeholder={{
                        color: "#9A9A9A",
                        fontSize: "14px",
                      }}
                      required={true}
                      {...formik.getFieldProps("email")}
                    />
                  </Field.Root>
                  <Button
                    bg={"primary"}
                    borderRadius={"3xl"}
                    type="submit"
                    loading={newsletterMutation.isPending}
                    loadingText="Subscribing..."
                  >
                    Subscribe
                  </Button>
                </Stack>
              </form>
            </Stack>

            <Stack
              flex={{ base: 1, md: 3 }}
              direction={{ base: "column", sm: "row" }}
              justify={"space-between"}
              gap={{ base: 6, sm: 4, md: 8 }}
              order={{ base: 1, md: 2 }}
              width="full"
            >
              {/* LOGO */}
              <Stack
                justify={"space-around"}
                flex={1}
                minWidth={{ base: "auto", sm: "200px" }}
                align="center"
              >
                <ProgressLink href="/">
                  <Image
                    src="/logo.svg"
                    alt="Logo"
                    width={{ base: "123px", sm: "123px", md: "190px" }}
                    height={{ base: "21px", sm: "21px", md: "35px" }}
                  />
                </ProgressLink>
                <Stack width={"full"} spaceY={2} align="center">
                  <Link
                    fontSize={{ base: "12px", sm: "14px" }}
                    color={"#1E1E1E"}
                    letterSpacing={"1.5px"}
                    href="mailto:Info@jennysglowng.com"
                    textDecoration={"none"}
                    textAlign="center"
                  >
                    Info@jennysglowng.com
                  </Link>
                  <HStack gap={3} justify="center">
                    <Link href="https://www.facebook.com/jennysglownigeria">
                      <Image
                        src="/facebook.svg"
                        alt="Facebook"
                        width={"24px"}
                        height={"24px"}
                      />
                    </Link>
                    <Link href="https://www.instagram.com/Jennysglownigeria_bu">
                      <Image
                        src="/instagram.svg"
                        alt="Instagram"
                        width="24px"
                        height={"24px"}
                      />
                    </Link>
                    <Link href="https://www.youtube.com/c/JennysGlowSkincare">
                      <Image
                        src="/youtube.svg"
                        alt="YouTube"
                        width="32px"
                        height={"24px"}
                      />
                    </Link>
                  </HStack>
                </Stack>
              </Stack>

              {/* LINKS */}
              <Stack
                flex={1}
                align={{ base: "center", sm: "flex-start" }}
                minWidth={{ base: "auto", sm: "150px" }}
              >
                <FooterLink href="/company">About Us</FooterLink>
                <FooterLink href="contact-us">Contact us</FooterLink>
                <FooterLink href="/track-order">Track order</FooterLink>
                <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
                <FooterLink href="/stores">Store locations</FooterLink>
                <FooterLink href="/disclaimer">Disclaimers</FooterLink>
              </Stack>

              {/* CURRENCY SWITCHER - Desktop Only */}
              <Stack
                flex={1}
                display={{ base: "none", md: "flex" }}
                align="flex-start"
                minWidth="200px"
              >
                <Text
                  fontSize="14px"
                  color={"#1E1E1E"}
                  textTransform={"uppercase"}
                  fontWeight={500}
                  letterSpacing={"1.5px"}
                  lineHeight="24px"
                  mb={2}
                >
                  Shopping Location
                </Text>
                <Box>
                  <CurrencySwitcher />
                </Box>
              </Stack>
            </Stack>

            {/* CURRENCY SWITCHER - Mobile Position */}
            <Stack
              order={{ base: 2, md: 3 }}
              width={{ base: "full", md: "auto" }}
              align={{ base: "center", md: "flex-start" }}
              py={{ base: 4, md: 0 }}
              display={{ base: "flex", md: "none" }}
            >
              <Text
                fontSize="14px"
                color={"#1E1E1E"}
                textTransform={"uppercase"}
                fontWeight={500}
                letterSpacing={"1.5px"}
                lineHeight="24px"
                mb={2}
                textAlign={{ base: "center", md: "left" }}
              >
                Shopping Location
              </Text>
              <Box>
                <CurrencySwitcher />
              </Box>
            </Stack>
          </Stack>
          <Separator size={"md"} />
          <VStack width="full">
            <Text fontSize={{ base: "12px", md: "14px" }}>
              {" "}
              &copy; {new Date().getFullYear()} Jenny’s Glow Skin care
            </Text>
          </VStack>
          {/* <VStack width="full">
          <Text fontSize={{ base: "12px", md: "14px" }}>
            {" "}
            Designed by{" "}
            <Link
              color={"#e63946"}
              fontWeight={"bold"}
              href="https://wa.me/2348162698617"
            >
              Fosa-Tech
            </Link>
          </Text>
        </VStack> */}
        </Stack>
      </Box>
    </SectionWrapper>
  );
};

export default Footer;

const FooterLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  return (
    <ProgressLink href={href}>
      <Text
        color={"#1E1E1E"}
        textTransform={"uppercase"}
        textDecoration={"none"}
        fontSize={{ base: "12px", sm: "14px" }}
        fontWeight={500}
        letterSpacing={"1.5px"}
        lineHeight={{ base: "16px", sm: "24px" }}
        _hover={{ color: "primary" }}
        focusRing={"none"}
        border={"none"}
        width={"fit-content"}
      >
        {children}
      </Text>
    </ProgressLink>
  );
};
