import { Box, Flex, Image, Stack, Text } from "@chakra-ui/react";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const AuthWrapper = ({ children }: Props) => {
  return (
    <Flex
      height={{ base: "auto", md: "100vh" }}
      width={"full"}
      gap={{ base: 12, "2xl": 24 }}
      direction={{ base: "column", md: "row" }}
      align={"center"}
      justify={"center"}
      py={{ base: 8, md: 0 }}
    >
      <Stack
        height={{ base: "auto", md: "94dvh" }}
        flex={1}
        maxWidth={"full"}
        width={"full"}
        position={"relative"}
      >
        <Box
          position="relative"
          height="full"
          borderRadius="3xl"
          overflow="hidden"
        >
          <Image
            src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/authImage.webp"
            height={{ base: "300px", sm: "350px", md: "full" }}
            alt="Background"
            width="full"
            objectFit="cover"
            borderRadius="3xl"
          />
          <Box
            position="absolute"
            top="0"
            left="0"
            width="full"
            height="full"
            bg="#00000033"
            borderRadius="3xl"
          />
        </Box>

        <Box
          bgColor={"white"}
          width={"fit-content"}
          p={2}
          borderRadius={"md"}
          position={"absolute"}
          top={"50%"}
          left={"50%"}
          transform={"translate(-50%, -50%)"}
        >
          <Image
            src="/logo.svg"
            alt="Logo"
            width={{ base: "120px", md: "190px" }}
            height={{ base: "21px", md: "35px" }}
          />
        </Box>

        <Flex
          width={"full"}
          height={{ base: "35px", md: "45px" }}
          blur={"46.67px"}
          bg={"#0000001A"}
          position="absolute"
          zIndex={1}
          bottom={7}
          align={"center"}
          justify={"center"}
          hideBelow={"sm"}
        >
          <Text
            fontSize={{ base: "16px", md: "16px" }}
            lineHeight={{ base: "18px", sm: "18px", md: "28px" }}
            fontWeight={700}
            color="white"
            padding="20px"
          >
            Reimagining beauty, one product at a time
          </Text>
        </Flex>
      </Stack>
      <Stack
        flex={1}
        align={"center"}
        justify={"center"}
        width={"full"}
        height={"full"}
      >
        {children}
      </Stack>
    </Flex>
  );
};

export default AuthWrapper;
