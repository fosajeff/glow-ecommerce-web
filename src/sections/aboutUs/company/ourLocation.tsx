"use client";

import CompanyLayout from "@/components/company/layout";
import ProgressLink from "@/components/shared/progressLink";
import { Button, Stack, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import React from "react";

const OurLocation = () => {
  const router = useRouter();
  return (
    <CompanyLayout
      header="Our locations"
      mainHeader="Glow Within Reach"
      image="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/location.webp"
      imageDirection="right"
      location
    >
      <Stack gap={8}>
        <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
          Discover{" "}
          <Text as={"span"} color={"#619303"}>
            Jenny’s Glow
          </Text>{" "}
          near you! Our thoughtfully chosen locations are designed to bring you
          closer to skincare that celebrates your natural glow. Visit us and
          experience beauty, redefined.
        </Text>

        <ProgressLink href={"/stores"}>
          <Button borderRadius={"3xl"} bgColor={"primary"}>
            See Locations
          </Button>
        </ProgressLink>
      </Stack>
    </CompanyLayout>
  );
};

export default OurLocation;
