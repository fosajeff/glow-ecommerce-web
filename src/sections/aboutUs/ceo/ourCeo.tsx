import CompanyLayout from "@/components/company/layout";
import { Stack, Text } from "@chakra-ui/react";
import React from "react";

const OurCEO = () => {
  return (
    <CompanyLayout
      header="Our CEO"
      mainHeader="Meet the Force Behind Jenny’s Glow"
      image="ceo1.webp"
      imageDirection="right"
      isCeo
    >
      <Stack gap={4}>
        <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
          Igbinoba Jennifer (born 10, January 1993), known as Jenny’s Glow , is
          a skincare and beauty entrepreneur and founder of{" "}
          <Text as={"span"} color={"#619303"}>
            Jenny’s Glow
          </Text>
          Skincare Enterprise.
        </Text>

        <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
          Jennifer, popularly known as{" "}
          <Text as={"span"} color={"#619303"}>
            Jenny’s Glow
          </Text>
          , is one of Africa's most successful skincare and beauty entrepreneurs
          who humbled herself in the line of the beauty business to own some of
          the most phenomenal discoveries and highest skincare and beauty
          selling products in Nigeria.{" "}
        </Text>
      </Stack>
    </CompanyLayout>
  );
};

export default OurCEO;
