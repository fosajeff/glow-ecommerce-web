import CompanyLayout from "@/components/company/layout";
import { Text } from "@chakra-ui/react";
import React from "react";

const SkincareBeauty = () => {
  return (
    <CompanyLayout
      header="CORE VALUES"
      mainHeader="Skincare & Beauty "
      image="hero3.webp"
      imageDirection="right"
      background
    >
      <Text fontSize={{ base: "14px", md: "16px" }} color={"#575757"}>
        At{" "}
        <Text as={"span"} color={"#619303"}>
          Jenny’s Glow
        </Text>
        , our core values are simple: authentic, clean skincare that works;
        empowering you to embrace your unique beauty; sustainable practices that
        care for the planet; and inclusivity for every skin type, tone, and
        texture. Because true beauty starts with believing you are
        beautiful—just as you are.
      </Text>
    </CompanyLayout>
  );
};

export default SkincareBeauty;
