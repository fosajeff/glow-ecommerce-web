import { Flex } from "@chakra-ui/react";
import React from "react";

const HeaderWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <Flex
      bg={"white"}
      width={"full"}
      justify={"center"}
      px={{ base: 2, sm: 4, md: 4, lg: 0 }}
    >
      <Flex
        bg={"white"}
        width={{
          base: "full",
          sm: "full",
          md: "full",
          lg: "85%",
          "2xl": "75%",
        }}
      >
        {children}
      </Flex>
    </Flex>
  );
};

export default HeaderWrapper;
