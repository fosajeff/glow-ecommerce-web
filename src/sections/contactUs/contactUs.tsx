"use client";

import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Button, Flex, Image, Stack, Text } from "@chakra-ui/react";
import React from "react";

const ContactUsSection = () => {
  return (
    <SectionWrapper>
      <Flex
        py={12}
        direction={{ base: "column", md: "row" }}
        gap={{ base: 6, md: 8 }}
        width={"full"}
      >
        <Stack flex={1} gap={4}>
          <CustomInput
            label="Name"
            inputProps={{ placeholder: "Enter your name" }}
          />
          <CustomInput
            label="Email"
            inputProps={{ placeholder: "Enter your email", type: "email" }}
          />
          <CustomTextArea
            label="Message"
            textAreaProps={{
              placeholder: "Enter your message",
              height: "120px",
            }}
          />
          <Button borderRadius={"3xl"} bgColor={"primary"}>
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
            src="/contact.webp"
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
  );
};

export default ContactUsSection;
