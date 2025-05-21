import { Stack, Text } from "@chakra-ui/react";
import { ReactNode } from "react";

interface DisclaimerContent {
  title: string;
  children: ReactNode;
}

export const DisclaimerContent = ({ title, children }: DisclaimerContent) => {
  return (
    <Stack spaceY={2}>
      <Text
        fontWeight={600}
        fontSize={{ base: "16px", sm: "18px" }}
        color={"#1E1E1E"}
        textTransform={"uppercase"}
      >
        {title}
      </Text>
      <Stack
        fontWeight={400}
        fontSize={{ base: "14px", sm: "16px" }}
        color={"#575757"}
        spaceY={2}
      >
        {children}
      </Stack>
    </Stack>
  );
};
