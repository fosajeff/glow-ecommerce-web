import { DisclaimerContent } from "@/components/shared/disclaimerContent";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { Separator, Stack, Text } from "@chakra-ui/react";
import React from "react";

const PrivacyPolicySection = () => {
  return (
    <SectionWrapper bg="white">
      <Stack separator={<Separator />} spaceY={4} my={6}>
        <DisclaimerContent title="Introduction">
          <Text>
            Jenny's Glow ("we," "us," or "our") is committed to protecting your
            privacy. This Privacy Policy explains what information we collect
            about you, how we use it, and your choices regarding your
            information.
          </Text>
        </DisclaimerContent>

        <DisclaimerContent title="Information We Collect">
          <Text>
            We collect information from you in various ways when you use our
            website, jennysglowng.com (the "Website"), and our related services
            (the "Services"). This information may include:
          </Text>
          <Text>
            Personal Information: This includes information that can identify
            you, such as your name, email address, mailing address, phone
            number, and payment information.
          </Text>
          {/* <Text>
            Browsing Information: This includes information about your browsing
            activity on the Website, such as the pages you visit, the links you
            click, and the searches you make.
          </Text>
          <Text>
            Device Information: This includes information about the device you
            use to access the Website, such as your device type, operating
            system, browser type, and IP address.
          </Text> */}
        </DisclaimerContent>

        <DisclaimerContent title="How We Use Your Information">
          <Text>We use your information for the following purposes:</Text>
          <Text>
            • To process your orders and provide you with the Services you
            request.
          </Text>
          <Text>
            • To send you important information about the Website and the
            Services, such as order confirmations, billing information, and
            customer service announcements.
          </Text>
          <Text>
            • To personalize your experience on the Website and provide you with
            relevant content and offers.
          </Text>
          <Text>• To improve the Website and the Services.</Text>
          <Text>
            • To comply with legal requirements and protect our rights and
            interests.
          </Text>
        </DisclaimerContent>

        <DisclaimerContent title="Sharing Your Information">
          <Text>
            We may share your information with the following third-party service
            providers who assist us in operating the Website and providing the
            Services:
          </Text>
          <Text>
            • Payment processors, such as Paystack, to process your payments.
          </Text>
          <Text>
            • Shipping companies, such as DHL, ABC, SOSA Logistics, UPS, etc.,
            to deliver your orders.
          </Text>
          {/* <Text>
            • Marketing and advertising partners, such as Google and Facebook,
            to provide you with targeted advertising.
          </Text> */}
          <Text>
            • Analytics providers, such as Google Analytics, to analyze how you
            use the Website.
          </Text>
          <Text>
            We may also share your information with third parties if we are
            required to do so by law, or if we believe that it is necessary to
            protect our rights or the rights of others.
          </Text>
        </DisclaimerContent>

        <DisclaimerContent title="Your Choices">
          <Text>
            You have the following choices regarding your information:
          </Text>
          <Text>
            • You can access and update your personal information by logging
            into your account on the Website.
          </Text>
          <Text>
            • You can unsubscribe from our marketing emails by clicking the
            "unsubscribe" link in any email you receive from us.
          </Text>
          <Text>
            • You can manage your cookies and other tracking technologies by
            adjusting your browser settings.
          </Text>
        </DisclaimerContent>

        <DisclaimerContent title="Children's Privacy">
          <Text>
            The Website is not intended for children under the age of 13. We do
            not knowingly collect personal information from children under the
            age of 13. If you are a parent or guardian and you believe that your
            child has provided us with personal information, please contact us
            immediately.
          </Text>
        </DisclaimerContent>

        <DisclaimerContent title="Security">
          <Text>
            We take reasonable measures to protect your information from
            unauthorized access, disclosure, alteration, or destruction.
          </Text>
        </DisclaimerContent>

        <DisclaimerContent title="Changes to This Privacy Policy">
          <Text>
            We may update this Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on the Website.
            You are advised to review this Privacy Policy regularly for any
            changes.
          </Text>
        </DisclaimerContent>

        <DisclaimerContent title="Contact Us">
          <Text>
            If you have any questions about this Privacy Policy, please contact
            us at: info@jennysglowng.com
          </Text>
        </DisclaimerContent>
      </Stack>
    </SectionWrapper>
  );
};

export default PrivacyPolicySection;
