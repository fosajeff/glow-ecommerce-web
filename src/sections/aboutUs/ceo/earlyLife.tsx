import CompanyLayout from "@/components/company/layout";
import { Stack, Text } from "@chakra-ui/react";
import React from "react";

const EarlyLife = () => {
  return (
    <CompanyLayout
      header="Early Life"
      mainHeader="The Beginning"
      image="ceo2.webp"
      imageDirection="left"
      background
      isCeo
    >
      <Stack gap={4}>
        <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
          <Text as={"span"} color={"#619303"}>
            Jenny’s Glow
          </Text>{" "}
          hails from Oredo local government area of Edo State, Nigeria. She
          attended Idia Girls College in Benin City and in 2011 she was admitted
          in Ambrose Ali University (AAU), Edo State
        </Text>
      </Stack>
    </CompanyLayout>
  );
};

export default EarlyLife;
