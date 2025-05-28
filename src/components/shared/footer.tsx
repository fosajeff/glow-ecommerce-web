import React from "react";
import SectionWrapper from "./sectionWrapper";
import {
  Button,
  Flex,
  HStack,
  Image,
  Input,
  Link,
  Separator,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";

const Footer = () => {
  return (
    <SectionWrapper bg="secondary">
      <Stack width="full" scaleY={4} py={4}>
        <Flex
          direction={{
            base: "column-reverse",
            sm: "column-reverse",
            md: "row",
          }}
          justify={"space-between"}
          gap={{ base: 12, sm: 12, md: 2 }}
          pt={12}
          pb={8}
        >
          {/* SUBSCRIBE */}
          <Stack
            maxWidth={{ base: "full", sm: "full", md: "300px" }}
            spaceY={2}
            order={{ base: 1, lg: 3 }}
          >
            <Text
              fontFamily={"var(--font-dm-serif-display)"}
              fontWeight={"400"}
              fontSize={"18px"}
              color={"#1E1E1E"}
              lineHeight={"24px"}
            >
              <Text
                as={"span"}
                fontFamily={"var(--font-dm-serif-display)"}
                fontWeight={"400"}
                fontSize={"18px"}
                color={"primary"}
                lineHeight={"24px"}
              >
                Subscribe to our newsletter
              </Text>{" "}
              and get updates and special offers straight to your email!
            </Text>
            <Input
              type="text"
              placeholder="Enter your email address"
              width={"full"}
              height={"44px"}
              bg={"white"}
              borderRadius={"20px"}
              focusRingColor={"primary"}
              borderColor={"#5757574D"}
              _placeholder={{
                color: "#9A9A9A",
                fontSize: "14px",
              }}
            />
            <Button bg={"primary"} borderRadius={"3xl"}>
              Subscribe
            </Button>
          </Stack>

          <Flex flex={{ base: 1, lg: 3 }} justify={"space-between"} gap={8}>
            {/* LOGO */}
            <Stack justify={"space-around"} flex={1}>
              <Image
                src="/logo.svg"
                alt="Logo"
                width={{ base: "123px", sm: "123px", md: "190px" }}
                height={{ base: "21px", sm: "21px", md: "35px" }}
              />
              <Stack width={"max-content"} spaceY={2}>
                <Link
                  fontSize={{ base: "10px", sm: "12px" }}
                  color={"#1E1E1E"}
                  letterSpacing={"1.5px"}
                  href="mailto:Info@jennysglowng.com"
                  textDecoration={"none"}
                >
                  Info@jennysglowng.com
                </Link>
                <HStack gap={2} justify={"space-between"}>
                  <Link href="https://www.facebook.com/jennysglownigeria">
                    <Image
                      src="/facebook.svg"
                      alt="Logo"
                      width={"24px"}
                      height={"24px"}
                    />
                  </Link>
                  <Link href="https://www.instagram.com/Jennysglownigeria_bu">
                    <Image
                      src="/instagram.svg"
                      alt="Logo"
                      width="24px"
                      height={"24px"}
                    />
                  </Link>
                  <Link href="https://www.youtube.com/c/JennysGlowSkincare">
                    <Image
                      src="/youtube.svg"
                      alt="Logo"
                      width="32px"
                      height={"24px"}
                    />
                  </Link>
                </HStack>
              </Stack>
            </Stack>

            {/* LINKS */}
            <Stack flex={1}>
              <FooterLink href="/company">Company</FooterLink>
              <FooterLink href="contact-us">Contact us</FooterLink>
              <FooterLink href="/track-order">Track order</FooterLink>
              <FooterLink href="/stores">Store locations</FooterLink>
              <FooterLink href="/disclaimer">Disclaimers & Policies</FooterLink>
            </Stack>
          </Flex>
        </Flex>
        <Separator size={"md"} />
        <VStack width="full">
          <Text fontSize={"12px"}>
            {" "}
            &copy; {new Date().getFullYear()} Jenny’s Glow Skin care
          </Text>
        </VStack>
      </Stack>
    </SectionWrapper>
  );
};

export default Footer;

const FooterLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  return (
    <Link
      href={href}
      color={"#1E1E1E"}
      textTransform={"uppercase"}
      textDecoration={"none"}
      fontSize={{ base: "10px", sm: "12px" }}
      fontWeight={500}
      letterSpacing={"1.5px"}
      lineHeight={{ base: "16px", sm: "24px" }}
      _hover={{ color: "primary" }}
      focusRing={"none"}
      border={"none"}
    >
      {children}
    </Link>
  );
};
