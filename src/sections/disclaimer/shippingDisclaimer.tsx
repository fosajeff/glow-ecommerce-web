import { DisclaimerContent } from "@/components/shared/disclaimerContent";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Stack, Separator, Text } from "@chakra-ui/react";
import React from "react";

const ShippingDisclaimer = () => {
  return (
    <SectionWrapper bg="white">
      <Stack separator={<Separator />} spaceY={4} my={6}>
        <DisclaimerContent title="Tracking">
          <Text>
            Once your order has been shipped, you will be provided a tracking
            number that can be used to track the status of the delivery. Please
            monitor the status of your delivery closely and ensure that you
            retrieve the package as soon as it is delivered to the address.
            Signature confirmation is required for DHL deliveries.{" "}
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="Lost Package">
          <Text>
            If you did not find your package after it was marked as 'delivered',
            please ask around your neighborhood if someone has received your
            package on your behalf. Also, please report the issue to us
            immediately via email info@jennysglowng.com. Jennysglownigeria will
            NOT be held responsible for incorrect mailing address provided by
            the customer or lost/stolen packages.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="Returned Package">
          <Text>
            If your package has been returned to our office due to an incorrect
            address you provided, you will be contacted by Jennysglownigeria via
            phone or email. Please note, you will be responsible for paying
            another shipping to delivery fee to reship the package.
          </Text>
        </DisclaimerContent>
        <DisclaimerContent title="Duty/Customs fee">
          <Text>
            Some international countries requires customers to pay for
            duty/customs fee to receive their package. The amount on the fees
            depends on the country's rules and regulations. This amount is NOT
            included in your delivery fee paid to Jenny’s glow. Once notified
            about this duty/customs fee, please follow-up with them and make
            your payment immediately so that your package can be delivered to
            you.
          </Text>
        </DisclaimerContent>
      </Stack>
    </SectionWrapper>
  );
};

export default ShippingDisclaimer;
