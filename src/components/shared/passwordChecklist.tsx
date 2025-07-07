import { passwordChecklist } from "@/utils/constants";
import { VStack, Text, HStack } from "@chakra-ui/react";
import { FaRegCheckCircle } from "react-icons/fa";

interface PasswordChecklistProps {
  password: string;
  size?: "sm" | "md";
}

const PasswordChecklist = ({ password, size }: PasswordChecklistProps) => {
  return (
    <VStack align="start" fontSize={size == "sm" ? "8px" : "13px"} gap={1}>
      {passwordChecklist.map((check, index) => {
        const isValid = check.validate(password);
        return (
          <HStack key={index} color={isValid ? "green.500" : "red.500"}>
            {isValid && <FaRegCheckCircle />}
            <Text as="span" fontSize={size == "sm" ? "11px" : "13px"}>
              {check.label}.
            </Text>
          </HStack>
        );
      })}
    </VStack>
  );
};

export default PasswordChecklist;
