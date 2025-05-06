"use client";

import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Button,
  Flex,
  HStack,
  Image,
  Stack,
  VStack,
} from "@chakra-ui/react";
import React from "react";

type Props = {};

const TrackOrderSection = (props: Props) => {
  return (
    <SectionWrapper bg={"white"}>
      <Stack width={"full"} justify={"center"} align={"center"} my={12}>
        <Stack gap={12} maxWidth={{ base: "full", md: "663px" }}>
          <Box width={"full"}>
            <Image
              src="/trackOrder.png"
              width={"full"}
              height={{ base: "auto", md: "316px" }}
              objectFit={"cover"}
            />
          </Box>

          <HStack>
            <CustomInput inputProps={{ placeholder: "Enter order number" }} />
            <Button bg={"primary"} color={"white"} borderRadius={"3xl"}>
              Track Order
            </Button>
          </HStack>
        </Stack>
      </Stack>
    </SectionWrapper>
  );
};

export default TrackOrderSection;
