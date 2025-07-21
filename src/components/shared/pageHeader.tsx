import { HStack, Image, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { BsArrowRight } from "react-icons/bs";

interface Props {
  pages?: string[];
  title: string;
  styles?: any;
}

const PageHeader = ({ title, pages, styles }: Props) => {
  return (
    <VStack
      width={"full"}
      bg={"secondary"}
      py={4}
      minHeight={{ base: "60px", sm: "75px" }}
      // mt={"170px"}
      align={"center"}
      justify={"center"}
      {...styles}
    >
      <HStack>
        <Image
          src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/1.svg"
          alt="leaf"
          width={{ base: "22px", sm: "30px" }}
          height={{ base: "22px", sm: "40px" }}
        />
        <Text
          as="h2"
          fontSize={{ base: "20px", sm: "24px", md: "28px" }}
          fontWeight={400}
          fontFamily={"var(--font-dm-serif-display)"}
          color={"#3E3E3E"}
          textTransform={"capitalize"}
        >
          {title}
        </Text>
        <Image
          src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/2.svg"
          alt="leaf"
          width={{ base: "22px", sm: "30px" }}
          height={{ base: "22px", sm: "40px" }}
        />
      </HStack>

      {pages && (
        <HStack
          spaceX={2}
          separator={<BsArrowRight size={"12px"} color="#414141" />}
        >
          {pages?.map((page, index) => (
            <Text
              key={index}
              letterSpacing={"1.5px"}
              fontSize={{ base: "12px", sm: "12px" }}
              fontWeight={400}
              color={pages?.length == index + 1 ? "primary" : "#414141"}
              textDecoration={pages?.length == index + 1 ? "underline" : "none"}
              maxWidth={{ base: "150px", sm: "190px", md: "full" }}
            >
              {page}
            </Text>
          ))}
        </HStack>
      )}
    </VStack>
  );
};

export default PageHeader;
