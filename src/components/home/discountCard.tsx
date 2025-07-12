import { Button, Flex, Image, Stack, Text } from "@chakra-ui/react";
import Link from "next/link";
import React from "react";
import { LiaAngleRightSolid } from "react-icons/lia";
import ProgressLink from "../shared/progressLink";

type Props = {
  isPrimary?: boolean;
  details: {
    title: string;
    description: string;
    image: string;
  };
};

const DiscountCard = ({ isPrimary, details }: Props) => {
  return (
    <Stack
      borderRadius={"4xl"}
      py={8}
      px={6}
      bg={isPrimary ? "primary" : "white"}
      border={isPrimary ? "none" : "1px solid #1E1E1E26"}
      position={"relative"}
      gap={4}
      width={"full"}
      minHeight={"370px"}
      overflow={"hidden"}
      justify={"center"}
    >
      <Flex
        borderRadius={"full"}
        px={3}
        py={1}
        bg={isPrimary ? "#FFFFFF26" : "secondary"}
        width={"fit-content"}
      >
        <Text color={isPrimary ? "white" : "primary"} fontSize={"16px"}>
          Over 30% discount now
        </Text>
      </Flex>
      <Stack gap={4} maxWidth={"220px"} zIndex={2}>
        <Text
          fontFamily={"var(--font-dm-serif-display)"}
          color={isPrimary ? "white" : "#1E1E1E"}
          fontWeight={400}
          fontSize={{ base: "30px", sm: "35px" }}
          lineHeight={{ base: "35px", sm: "45px" }}
        >
          {details.title}
        </Text>
        <Text
          color={isPrimary ? "white" : "#1E1E1E"}
          fontWeight={500}
          fontSize={{ base: "16px", sm: "18px" }}
        >
          {details.description}
        </Text>
      </Stack>
      <ProgressLink href={"/shop"}>
        <Button
          bg={isPrimary ? "white" : "primary"}
          color={isPrimary ? "#1E1E1E" : "white"}
          borderRadius={"2xl"}
          width={"fit-content"}
          fontSize={"16px"}
          fontWeight={600}
          zIndex={2}
        >
          Shop now
          <LiaAngleRightSolid size={14} />
        </Button>
      </ProgressLink>

      <Image
        src={details.image}
        alt={`${details.title} discount`}
        height={"300px"}
        width={"250px"}
        position={"absolute"}
        bottom={0}
        right={0}
      />
    </Stack>
  );
};

export default DiscountCard;
