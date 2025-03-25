import { HStack, Image, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { BsArrowRight } from "react-icons/bs";

interface Props {
  pages?: string[];
  title: string;
}

const PageHeader = ({ title, pages }: Props) => {
  return (
    <VStack
      width={"full"}
      py={4}
      height={"auto"}
      mt={"160px"}
      justify={"center"}
    >
      <HStack>
        <Image src="/1.svg" alt="leaf" width={"30px"} height={"40px"} />
        <Text
          as="h2"
          fontSize={"28px"}
          fontWeight={400}
          fontFamily={"var(--font-dm-serif-display)"}
          color={"#3E3E3E"}
        >
          {title}
        </Text>
        <Image src="/2.svg" alt="leaf" width={"30px"} height={"40px"} />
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
              fontSize={"12px"}
              fontWeight={400}
              color={pages?.length == index + 1 ? "primary" : "#414141"}
              textDecoration={pages?.length == index + 1 ? "underline" : "none"}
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
