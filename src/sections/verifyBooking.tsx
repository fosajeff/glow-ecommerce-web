"use client";

import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Button,
  HStack,
  Image,
  Stack,
  Strong,
  Text,
} from "@chakra-ui/react";
import React from "react";

type Props = {};

const VerifyBookingSection = (props: Props) => {
  return (
    <SectionWrapper bg={"white"}>
      <Stack width={"full"} justify={"center"} align={"center"} my={12}>
        <Stack gap={12} maxWidth={{ base: "full", md: "663px" }}>
          <Box width={"full"}>
            <Image
              src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/verifyBooking.png"
              width={"full"}
              height={{ base: "auto", md: "316px" }}
              objectFit={"cover"}
            />
          </Box>

          <Stack gap={4}>
            <Text color={"#575757"} fontSize={{ base: "14px", md: "16px" }}>
              Kindly note that this process is for those who made payment using
              the <Strong>Book and Hold</Strong> order method only. If you used
              the <Strong>Instant Payment</Strong> option of payment then your
              order is already automatically verified and uploading your receipt
              here will <Strong>void your payment.</Strong>
            </Text>
            <HStack>
              <CustomInput inputProps={{ placeholder: "Enter booking code" }} />
              <Button bg={"primary"} color={"white"} borderRadius={"3xl"}>
                Verify Code
              </Button>
            </HStack>
          </Stack>
        </Stack>
      </Stack>
    </SectionWrapper>
  );
};

export default VerifyBookingSection;
