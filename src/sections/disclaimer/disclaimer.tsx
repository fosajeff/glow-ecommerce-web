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
            All sales are final. Due to sanitary concerns, we do not offer
            exchanges either.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="DELIVERY NOTICE">
          <Text>
            Your package will be delivered within a month. This is a worst-case
            scenario as orders can come earlier than this.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="DISCLAIMER">
          <Text>
            Thank you for choosing Jenny's Glow Skincare. We sell organic
            skincare products that are made with all-natural/organic
            ingredients, which have been tested and approved by NAFDAC (National
            Agency for Food and Drug Administration and Control) in Nigeria. It
            is always advisable to get a skin recommendation before purchasing
            any new skincare products to ensure that you get good results. It is
            also very important to know whether or not you have sensitive skin.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="WARNING">
          <Text>
            For External use only, if irritation occurs stop using
            immediately.Store in a cool and dry place away from sunlight. If you
            are uncertain about possible skin sensitivity, please do a patch
            test before use or consult with your healthcare professional. If you
            experience sensitivity or allergic reaction, please discontinue use
            and seek medical attention. Jenny’s Glow makes no claim to cure or
            prevent any disease or medical problem and is not intended to
            substitute any other therapy or medical advice. Do not disregard
            medical advice or delay seeking medical advice because of
            information that you've seen on the Jenny’s Glow website or social
            media platforms.
          </Text>
          <Text>
            {" "}
            From time to time, Jenny’s Glow will advertise testimonials from our
            customers for illustration purposes only. These testimonials
            photos/videos are from real customers showing the results they
            achieved by using our skincare products. They are not intended to
            guarantee that current or future customers will achieve the same
            results. Results will vary especially because each individual's skin
            type is different. As you purchase products, you fully agree that
            there is no guarantee as to the specific outcome or results that you
            can achieve from these products. You agree to absolve us from any
            liability or loss to you or any other person that may occur from the
            use of the products that you purchase and receive from this skincare
            brand.
          </Text>
        </DisclaimerContent>
      </Stack>
    </SectionWrapper>
  );
};

export default DisclaimerSection;
