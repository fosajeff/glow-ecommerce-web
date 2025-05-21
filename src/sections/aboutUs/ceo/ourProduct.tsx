import CompanyLayout from "@/components/company/layout";
import { Stack, Text } from "@chakra-ui/react";
import React from "react";

const OurProduct = () => {
  return (
    <CompanyLayout
      header="Our PRODUCT"
      mainHeader="Grit, Brains & Growth"
      image="ceo3.webp"
      imageDirection="right"
      isCeo
    >
      <Stack gap={4}>
        <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
          Through hard work, sleepless nights and self determination, she
          registered her brand with teh Corporate Affairs Commission (CAC) and
          went to build an empire.{" "}
          <Text as={"span"} color={"#619303"}>
            Jenny’s Glow
          </Text>{" "}
          Skincare started from the bottom.
        </Text>

        <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
          <Text as={"span"} color={"#619303"}>
            Jenny’s Glow
          </Text>
          is the brains behind the most phenomenal discovery of the super
          powered products for skin and beauty and the highest selling products
          in Nigeria.
        </Text>
        <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
          Igbinoba Jennifer started her business{" "}
          <Text as={"span"} color={"#619303"}>
            "Jenny’s Glow"
          </Text>{" "}
          in the year 2017 and she has gained lots of testimonies from clients
          around the globe
        </Text>
      </Stack>
    </CompanyLayout>
  );
};

export default OurProduct;
