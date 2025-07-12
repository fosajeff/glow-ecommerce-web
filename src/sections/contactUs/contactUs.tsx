"use client";

import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Button, Flex, Image, Stack, Text } from "@chakra-ui/react";
import React from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { toaster } from "@/components/ui/toaster";
import { contactUsFn } from "@/features/others/otherApi";
import ReCAPTCHA from "react-google-recaptcha";

interface IContactUs {
  email: string;
  name: string;
  message: string;
  token: string;
}

const ContactUsSection = () => {
  const schema = Yup.object().shape({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
    name: Yup.string().required("Name is required"),
    message: Yup.string().required("Message is required"),
    token:
      process.env.NODE_ENV === "production"
        ? Yup.string().required("Captcha is required")
        : Yup.string().nullable(),
  });

  const formik = useFormik<IContactUs>({
    initialValues: {
      email: "",
      name: "",
      message: "",
      token: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IContactUs) => {
      contactUsMutation.mutate(values);
    },
  });

  const contactUsMutation = useMutation({
    mutationFn: (data: IContactUs) => contactUsFn(data),
    onSuccess: () => {
      formik.resetForm();
      toaster.create({
        type: "success",
        title: "Submitted successfully",
        description:
          "Your message was received, our agent will reach out shortly!",
        duration: 5000,
      });
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Submission failed",
        description: error?.response?.data?.message,
      });
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <SectionWrapper>
        <Flex
          py={12}
          direction={{ base: "column", md: "row" }}
          gap={{ base: 6, md: 8 }}
          width={"full"}
        >
          <Stack flex={1} gap={4}>
            <CustomInput
              fieldRootProps={{
                invalid: formik.touched.name && !!formik.errors.name,
              }}
              formErrorMessage={formik.errors.name}
              required
              label="Name"
              inputProps={{
                placeholder: "Enter your name",
                required: true,
                ...formik.getFieldProps("name"),
              }}
            />
            <CustomInput
              fieldRootProps={{
                invalid: formik.touched.email && !!formik.errors.email,
              }}
              formErrorMessage={formik.errors.email}
              required
              label="Email"
              inputProps={{
                placeholder: "Enter your email",
                type: "email",
                required: true,
                ...formik.getFieldProps("email"),
              }}
            />
            <CustomTextArea
              fieldRootProps={{
                invalid: formik.touched.message && !!formik.errors.message,
              }}
              formErrorMessage={formik.errors.message}
              required
              label="Message"
              textAreaProps={{
                placeholder: "Enter your message",
                height: "120px",
                required: true,
                ...formik.getFieldProps("message"),
              }}
            />
            {process.env.NODE_ENV === "production" && (
              <ReCAPTCHA
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string}
                onChange={(token) => formik.setFieldValue("token", token || "")}
              />
            )}

            <Button
              borderRadius={"3xl"}
              bgColor={"primary"}
              type="submit"
              loading={contactUsMutation.isPending}
              loadingText="Submitting..."
            >
              Get in touch
            </Button>
          </Stack>
          <Box
            flex={1}
            position="relative"
            height="full"
            borderRadius="3xl"
            overflow="hidden"
          >
            <Image
              src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/contact.webp"
              height={{ base: "300px", sm: "350px", md: "full" }}
              width="full"
              objectFit="cover"
              borderRadius="3xl"
            />
            <Box
              position="absolute"
              top="0"
              left="0"
              width="full"
              height="full"
              bg="#00000033"
              borderRadius="3xl"
            />
            <Flex
              width={"full"}
              height={{ base: "35px", md: "45px" }}
              blur={"46.67px"}
              bg={"rgba(107, 105, 105, 0.5)"}
              position="absolute"
              zIndex={1}
              bottom={7}
              align={"center"}
              justify={"center"}
            >
              <Text
                fontSize={{ base: "12px", md: "16px" }}
                lineHeight={{ base: "18px", sm: "18px", md: "28px" }}
                fontWeight={700}
                color="white"
                padding="20px"
              >
                Our agents are standby and eager to hear from you{" "}
              </Text>
            </Flex>
          </Box>
        </Flex>
      </SectionWrapper>
    </form>
  );
};

export default ContactUsSection;
