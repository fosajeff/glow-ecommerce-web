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
    <SectionWrapper>
      <Stack width="full" scaleY={4} py={4}>
        <Flex justify={"space-between"} pt={8} pb={8}>
          <Stack justify={"space-around"}>
            <Image src="/logo.svg" alt="Logo" width={"190px"} height={"35px"} />
            <Stack width={"max-content"} spaceY={2}>
              <Link
                fontSize={"12px"}
                color={"#1E1E1E"}
                letterSpacing={"1.5px"}
                href="mailto:Info@jennysglowng.com"
                textDecoration={"none"}
              >
                Info@jennysglowng.com
              </Link>
              <HStack gap={2} justify={"space-between"}>
                <Link>
                  <Image
                    src="/facebook.svg"
                    alt="Logo"
                    width="24px"
                    height={"24px"}
                  />
                </Link>
                <Link>
                  <Image
                    src="/instagram.svg"
                    alt="Logo"
                    width="24px"
                    height={"24px"}
                  />
                </Link>
                <Link>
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
          <Stack>
            <FooterLink href="#">Company</FooterLink>
            <FooterLink href="#">Contact us</FooterLink>
            <FooterLink href="#">Track order</FooterLink>
            <FooterLink href="#">Store locations</FooterLink>
            <FooterLink href="#">Disclaimers & Policies</FooterLink>
          </Stack>
          <Stack maxWidth={"300px"} spaceY={2}>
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
      fontSize={"12px"}
      fontWeight={500}
      letterSpacing={"1.5px"}
      lineHeight={"24px"}
      _hover={{ color: "primary" }}
    >
      {children}
    </Link>
  );
};
