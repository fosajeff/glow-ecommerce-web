import { Image, Box, VStack } from "@chakra-ui/react";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const EmptyItem = ({ children }: Props) => {
  return (
    <VStack gap={4}>
      <Image
        src="/empty.png"
        alt="No item image"
        width={{ base: "210px", md: "300px" }}
        height={{ base: "180px", md: "260px" }}
      />
      <Box
        fontFamily={"var(--font-dm-serif-display)"}
        fontSize={{ base: "18px", md: "24px" }}
        fontWeight={400}
        color={"#3e3e3e"}
      >
        {children}
      </Box>
    </VStack>
  );
};

export default EmptyItem;
