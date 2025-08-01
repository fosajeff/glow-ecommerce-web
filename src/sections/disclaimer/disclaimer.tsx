import { DisclaimerContent } from "@/components/shared/disclaimerContent";
import PageHeader from "@/components/shared/pageHeader";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Separator, Stack, Text } from "@chakra-ui/react";
import React from "react";

const DisclaimerSection = () => {
  return (
    <SectionWrapper bg="white">
      <Stack separator={<Separator />} spaceY={4} my={6}>
        <DisclaimerContent title="Refund Policy">
          <Text>
            Due to the nature of our products and for hygiene and safety
            reasons, all sales are final. We do not offer refunds or exchanges
            once a purchase is completed. Customers are advised to thoroughly
            review their order and seek professional skin consultation before
            purchase.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="DELIVERY NOTICE">
          <Text>
            Our standard delivery timeline is 7–14 working days. However, during
            online promotional sales or high-volume periods, delivery may take
            up to 30 days. We appreciate your patience and remain committed to
            ensuring your order arrives safely.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="DISCLAIMER">
          <Text>
            Thank you for choosing Jenny’s Glow Skincare. Our products are made
            with high-quality, naturally derived ingredients and are approved by
            NAFDAC (Nigeria). To ensure the best results, we recommend a
            personalized skin consultation prior to use, especially if you have
            sensitive or reactive skin.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="USAGE WARNING">
          <Text>
            For external use only. Discontinue use immediately if irritation
            occurs. Store products in a cool, dry place away from direct
            sunlight. If uncertain about potential skin sensitivity, conduct a
            patch test or consult a qualified medical professional. Our products
            do not diagnose, treat, or cure medical conditions and are not
            substitutes for professional medical care.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="RESULTS & TESTIMONIALS">
          <Text>
            We occasionally feature authentic customer testimonials, including
            photos and videos, to share real skincare journeys. These are for
            illustrative purposes only individual results vary depending on skin
            type and condition.
          </Text>
          <Text>
            By purchasing from us, you acknowledge that results are not
            guaranteed and agree to absolve Jenny’s Glow Skincare of any
            liability arising from the use or misuse of our products.
          </Text>
        </DisclaimerContent>
      </Stack>
    </SectionWrapper>
  );
};

export default DisclaimerSection;
