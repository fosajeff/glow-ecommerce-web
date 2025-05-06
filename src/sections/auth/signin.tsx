"use client";

import AuthWrapper from "@/components/auth";
import { CustomInput } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Button,
  Checkbox,
  Heading,
  HStack,
  Link,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React from "react";
import { HiOutlineCheck } from "react-icons/hi";

const SignInSection = () => {
  return (
    <SectionWrapper bg="white">
      <AuthWrapper>
        <Stack spaceY={2} width={"full"}>
          <Stack>
            <Heading
              fontWeight={400}
              textAlign={"center"}
              fontSize={"32px"}
              color={"#1E1E1E"}
              fontFamily={"var(--font-dm-serif-display)"}
            >
              Welcome Back!
            </Heading>
            <Text textAlign={"center"} fontSize={"14px"} color={"#575757"}>
              Sign in to your account to get our complete experience
            </Text>
            <Separator />
          </Stack>
          <CustomInput
            label="Email"
            inputProps={{
              placeholder: "Enter your email address",
              type: "email",
            }}
          />
          <CustomInput
            label="Password"
            inputProps={{
              placeholder: "Enter your password",
              type: "password",
            }}
          />

          <HStack justify={"space-between"}>
            <Checkbox.Root
              //  checked={checked}
              //  onCheckedChange={(e) => setChecked(!!e.checked)}
              colorPalette={"green"}
              size={"sm"}
            >
              <Checkbox.HiddenInput />
              <Checkbox.Control
                _checked={{
                  bg: "primary",
                  borderColor: "primary",
                  color: "white",
                }}
              >
                <HiOutlineCheck />
              </Checkbox.Control>
              <Checkbox.Label
                fontSize={"16px"}
                fontWeight={400}
                color={"#575757"}
              >
                Remember me
              </Checkbox.Label>
            </Checkbox.Root>
            <Link focusRing={"none"} border={"none"} color={"primary"}>
              Forgot Password?
            </Link>
          </HStack>
          <Button
            flex={1}
            borderRadius={"20px"}
            color={"white"}
            bg={"primary"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            py={2.5}
            border={"1px solid #1E1E1E4D"}
          >
            Sign in
          </Button>
          <HStack justify={"center"}>
            <Text fontSize={"14px"} color={"#575757"}>
              Don't have an account?
            </Text>
            <Link focusRing={"none"} border={"none"} color={"primary"}>
              Sign up
            </Link>
          </HStack>
        </Stack>
      </AuthWrapper>
    </SectionWrapper>
  );
};

export default SignInSection;
