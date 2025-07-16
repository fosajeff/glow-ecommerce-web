"use client";

import { Suspense, useEffect, useState } from "react";
import { Button, Spinner, Stack, Text, VStack } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import {
  resendVerificationLinkFn,
  verifyAccountFn,
} from "@/features/auth/authApi";
import { MessageDialog } from "@/components/shared/dialog";
import { useSearchParams, useRouter } from "next/navigation";
import { toaster } from "@/components/ui/toaster";
import LoadingItem from "@/components/shared/loadingItem";
import Link from "next/link";
import ProgressLink from "@/components/shared/progressLink";

// Wrap the main component in Suspense
const VerifyAccountContent = () => {
  const [isSuccessful, setIsSuccessful] = useState(false);
  const [isResendSuccessful, setIsResendSuccessful] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const urlToken = searchParams.get("token");
  const token = urlToken?.split("?")[0];
  const email = urlToken?.split("?")[1]?.split("=")[1];

  useEffect(() => {
    if (token) {
      verifyAccountMutation.mutate({ token });
    }
  }, [token]);

  const verifyAccountMutation = useMutation({
    mutationFn: (userData: { token: string }) => verifyAccountFn(userData),
    onSuccess: () => {
      setIsSuccessful(true);
    },
    onError: () => {
      setIsFailed(true);
    },
  });

  const resendVerificationLinkMutation = useMutation({
    mutationFn: (userData: { email: string }) =>
      resendVerificationLinkFn(userData),
    onSuccess: () => {
      setIsResendSuccessful(true);
      setIsFailed(false);
    },
    onError: () => {
      toaster.create({
        title: "Resend Failed",
        type: "error",
      });
    },
  });

  return (
    <>
      <VStack color="primary" height={"100vh"} justify={"center"}>
        {/* <Spinner borderWidth="4px" color="primary" size={"xl"} />
        <Text color="primary" fontWeight={600} fontSize={"24px"}>
          Verifying account, please wait...
        </Text> */}
        <LoadingItem>Verifying account, please wait...</LoadingItem>
      </VStack>

      {/* Success dialog */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={setIsSuccessful}
        title="Verification Successful"
        size="md"
        type="congrats"
        closeOnInteractOutside={false}
        placement="center"
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Congratulations! Your account has been verified... Sign in to
            continue
          </Text>
          <ProgressLink href={"/signin"}>
            <Button
              width={"full"}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              focusRing={"none"}
            >
              Sign in
            </Button>
          </ProgressLink>
        </Stack>
      </MessageDialog>

      {/* Resend dialog */}
      <MessageDialog
        isOpen={isResendSuccessful}
        onOpenChange={setIsResendSuccessful}
        title="Email Sent"
        size="md"
        type="success"
        closeOnInteractOutside={false}
        placement="center"
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            An account verification email has been sent. Check your mail!
          </Text>
        </Stack>
      </MessageDialog>

      {/* Failed dialog */}
      <MessageDialog
        isOpen={isFailed}
        onOpenChange={setIsFailed}
        title="Verification Failed"
        size="md"
        type="error"
        closeOnInteractOutside={false}
        placement="center"
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Account verification failed! Please click to resend a verification
            email.
          </Text>
          <Button
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            color={"primary"}
            borderColor={"primary"}
            borderWidth={"1px"}
            fontWeight={600}
            variant="outline"
            focusRing={"none"}
            loading={resendVerificationLinkMutation.isPending}
            loadingText={"Resending email..."}
            onClick={() =>
              email && resendVerificationLinkMutation.mutate({ email })
            }
          >
            Resend
          </Button>
        </Stack>
      </MessageDialog>
    </>
  );
};

// Main exported component with Suspense boundary
const VerifyAccountPage = () => {
  return (
    <Suspense
      fallback={
        <VStack color="primary" height={"100vh"} justify={"center"}>
          <LoadingItem>Verifying account, please wait...</LoadingItem>
        </VStack>
      }
    >
      <VerifyAccountContent />
    </Suspense>
  );
};

export default VerifyAccountPage;
