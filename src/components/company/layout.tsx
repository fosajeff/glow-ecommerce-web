import { Flex, Heading, Image, Stack, Text } from "@chakra-ui/react";
import React, { ReactNode } from "react";
import SectionWrapper from "../shared/sectionWrapper";

type Props = {
  header: string;
  mainHeader: string;
  children: ReactNode;
  image: string;
  imageDirection: "left" | "right";
  background?: boolean;
  location?: boolean;
  isCeo?: boolean;
};

const CompanyLayout = ({
  header,
  children,
  image,
  mainHeader,
  imageDirection,
  background = false,
  location,
  isCeo,
}: Props) => {
  return (
    <SectionWrapper bg={background ? "main.50" : "white"}>
      <Stack width={{ base: "full", lg: "941px" }} mx={"auto"} py={12} gap={6}>
        <Flex
          align={"center"}
          direction={{
            base:
              imageDirection == "right" && location
                ? "column"
                : imageDirection == "right" && !location
                ? "column"
                : "column-reverse",
            md: "row",
          }}
          gap={{ base: 4, md: 8 }}
        >
          {imageDirection == "left" && (
            <Stack
              flex={1}
              width={"full"}
              align="center"
              justify="center"
              mx={"auto"}
              borderRadius={"3xl"}
              overflow="hidden"
            >
              <Image
                src={image}
                width={{ base: "full", lg: "400px" }}
                height={{ base: "350px", lg: "450px" }}
                borderRadius={"3xl"}
                objectFit={isCeo ? "contain" : "cover"}
              />
            </Stack>
          )}
          <Stack flex={1} gap={{ base: 3, md: 6 }}>
            <Text
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={700}
              color={"#619303"}
              textTransform={"uppercase"}
              textAlign={{ base: "center", md: isCeo ? "center" : "start" }}
            >
              {header}
            </Text>
            <Heading
              fontSize={{ base: "20px", md: "32px", lg: "48px" }}
              fontWeight={400}
              fontFamily={"var(--font-dm-serif-display)"}
              color={"#1E1E1E"}
              textAlign={{
                base: "center",
                md: location || isCeo ? "start" : "center",
              }}
              lineHeight={{ base: "24px", md: "44px" }}
            >
              {mainHeader}
            </Heading>
            {children}
          </Stack>
          {imageDirection == "right" && (
            <Stack
              flex={1}
              align="center"
              justify="center"
              width={{ base: "full", lg: "400px" }}
              height={{
                base: location ? "300px" : "350px",
                lg: location ? "350px" : "400px",
              }}
              borderRadius={"2xl"}
              overflow="hidden"
            >
              <Image
                src={image}
                width={"full"}
                height={"full"}
                borderRadius={"2xl"}
                objectFit={isCeo ? "contain" : "cover"}
              />
            </Stack>
          )}
        </Flex>
      </Stack>
    </SectionWrapper>
  );
};

export default CompanyLayout;
