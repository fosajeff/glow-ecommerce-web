import { passwordChecklist } from "@/utils/constants";
import { VStack, Text, HStack } from "@chakra-ui/react";
import { FaRegCheckCircle } from "react-icons/fa";

interface PasswordChecklistProps {
  password: string;
}

const PasswordChecklist = ({ password }: PasswordChecklistProps) => {
  return (
    <VStack align="start" fontSize="13px">
      {passwordChecklist.map((check, index) => {
        const isValid = check.validate(password);
        return (
          <HStack key={index} color={isValid ? "green.500" : "red.500"}>
            {isValid && <FaRegCheckCircle />}
            <Text as="span">{check.label}</Text>
          </HStack>
        );
      })}
    </VStack>
  );
};

export default PasswordChecklist;
