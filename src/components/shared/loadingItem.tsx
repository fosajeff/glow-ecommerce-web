import { Box, VStack } from "@chakra-ui/react";
import React, { ReactNode } from "react";
import { FadeLoader } from "react-spinners";

type Props = {
  children: ReactNode;
};

const LoadingItem = ({ children }: Props) => {
  return (
    <VStack gap={4}>
      <FadeLoader color="#3a6e3d" />
      <Box
        fontFamily={"var(--font-dm-serif-display)"}
        fontSize={{ base: "16px", md: "18px" }}
        fontWeight={400}
        letterSpacing={0.5}
        color={"#3e3e3e"}
      >
        {children}
      </Box>
    </VStack>
  );
};

export default LoadingItem;
