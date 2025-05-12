"use client";

import { useEffect, useState } from "react";
import { Button, Spinner, Stack, Text, VStack } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import {
  resendVerificationLinkFn,
  verifyAccountFn,
} from "@/features/auth/authApi";
import { MessageDialog } from "@/components/shared/dialog";
import { useSearchParams, useRouter } from "next/navigation";
import { toaster } from "@/components/ui/toaster";

const VerifyAccountPage = () => {
  const [isSuccessful, setIsSuccessful] = useState(false);
  const [isResendSuccessful, setIsResendSuccessful] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  useEffect(() => {
    verifyAccountMutation.mutate({ token });
  }, [token]);

  const verifyAccountMutation = useMutation({
    mutationFn: (userData: any) => verifyAccountFn(userData),
    onSuccess: () => {
      setIsSuccessful(true);
    },
    onError: () => {
      setIsFailed(true);
    },
  });

  const resendVerifincationLinkMutation = useMutation({
    mutationFn: (userData: any) => resendVerificationLinkFn(userData),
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
        <Spinner borderWidth="4px" color="primary" size={"xl"} />
        <Text color="primary" fontWeight={600} fontSize={"24px"}>
          Verifying account, please wait...
        </Text>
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
          <Button
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
            focusRing={"none"}
            onClick={() => router.push("/signin")}
          >
            Sign in
          </Button>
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
            loading={resendVerifincationLinkMutation.isPending}
            loadingText={"Resending email..."}
            onClick={() =>
              resendVerifincationLinkMutation.mutate({
                email,
              })
            }
          >
            Resend
          </Button>
        </Stack>
      </MessageDialog>
    </>
  );
};

export default VerifyAccountPage;
