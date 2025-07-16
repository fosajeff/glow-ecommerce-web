import { Image, Box, VStack } from "@chakra-ui/react";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const EmptyItem = ({ children }: Props) => {
  return (
    <VStack gap={4}>
      <Image
        src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/empty.png"
        alt="No item image"
        width={{ base: "210px", md: "300px" }}
        height={{ base: "180px", md: "260px" }}
      />
      <Box
        fontFamily={"var(--font-dm-serif-display)"}
        fontSize={{ base: "16px", md: "18px" }}
        fontWeight={400}
        color={"#3e3e3e"}
        letterSpacing={0.5}
      >
        {children}
      </Box>
    </VStack>
  );
};

export default EmptyItem;
