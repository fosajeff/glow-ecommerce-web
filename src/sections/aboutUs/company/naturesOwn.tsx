import CompanyLayout from "@/components/company/layout";
import { Text } from "@chakra-ui/react";
import React from "react";

const NatureOwnGlow = () => {
  return (
    <CompanyLayout
      header="Our PRODUCT"
      mainHeader="Nature’s Own Glow"
      image="hero4.webp"
      imageDirection="left"
    >
      <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
        At{" "}
        <Text as={"span"} color={"#619303"}>
          Jenny’s Glow
        </Text>
        , we harness nature to create clean, effective skincare. Made with pure,
        naturally derived ingredients, our products nurture your skin and reveal
        its natural radiance—because true beauty glows from within.
      </Text>
    </CompanyLayout>
  );
};

export default NatureOwnGlow;
