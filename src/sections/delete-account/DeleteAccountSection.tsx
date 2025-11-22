import React, { useState } from "react";
import { Button, Stack, Text, Separator } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { DisclaimerContent } from "@/components/shared/disclaimerContent";
import { CustomInput } from "@/components/shared/inputs";
import { CustomDialog } from "@/components/shared/dialog";
import { toaster } from "@/components/ui/toaster";
import { signinFn } from "@/features/auth/authApi";
import { closeAccountFn } from "@/features/customer/customerApi";

const DeleteAccountSection = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");

  const loginMutation = useMutation({
    mutationFn: async () => {
      const res = await signinFn({ email, password });
      if (!res?.data?.auth?.access?.token)
        throw new Error("Invalid user account");
      return res?.data?.auth?.access?.token;
    },
  });

  const closeAccountMutation = useMutation({
    mutationFn: async (token: string) => {
      return await closeAccountFn(token);
    },
    onSuccess: () => {
      toaster.create({
        type: "success",
        title: "Account deleted successfully",
        description: "Your account has been deleted.",
      });
      setEmail("");
      setPassword("");
      setIsModalOpen(false);
    },
    onError: (err: any) => {
      setError(err?.message || "Failed to close account");
    },
  });

  const loading = loginMutation.isPending || closeAccountMutation.isPending;

  const handleDelete = () => {
    setError("");
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    setError("");
    try {
      const token = await loginMutation.mutateAsync();
      await closeAccountMutation.mutateAsync(token);
    } catch (err: any) {
      if (err?.response?.status === 401) {
        toaster.create({
          type: "error",
          title: "Invalid account information",
          description: "Please check your email and password.",
        });
        setPassword("");
        setIsModalOpen(false);
      }

      if (err?.response?.status === 403) {
        toaster.create({
          type: "error",
          title: "Failed to close account",
          description: "Account is inactive or does not exist",
        });
        setPassword("");
        setIsModalOpen(false);
      } else {
        setError(err?.message || "Invalid user account");
        setIsModalOpen(false);
      }
    }
  };

  return (
    <SectionWrapper bg="white">
      <Stack
        separator={<Separator />}
        spaceY={6}
        my={10}
        width={{ base: "100%", sm: "80%", md: "60%", lg: "50%" }}
        mx="auto"
        px={{ base: 4, sm: 8 }}
      >
        <Stack spaceY={5}>
          <CustomInput
            inputProps={{
              placeholder: "Email",
              value: email,
              onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value),
              type: "email",
              disabled: loading,
            }}
          />
          <CustomInput
            inputProps={{
              placeholder: "Password",
              value: password,
              onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                setPassword(e.target.value),
              type: "password",
              disabled: loading,
            }}
          />
          {error && (
            <Text color="red.500" fontSize="14px">
              {error}
            </Text>
          )}
          <Button
            bg="primary"
            color="white"
            borderRadius="3xl"
            fontWeight={600}
            fontSize={{ base: "16px", sm: "18px" }}
            py={6}
            onClick={handleDelete}
            loading={loading}
            _hover={{ bg: "primary", opacity: 0.85 }}
            width="full"
          >
            Delete Account
          </Button>
        </Stack>
      </Stack>
      <CustomDialog
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="Confirm Account Deletion"
        footer={
          <Stack direction="row" spaceX={4} justify="center" py={4}>
            <Button
              variant="outline"
              borderRadius="3xl"
              fontWeight={500}
              fontSize={{ base: "15px", sm: "16px" }}
              px={8}
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              bg="primary"
              color="white"
              borderRadius="3xl"
              fontWeight={600}
              fontSize={{ base: "15px", sm: "16px" }}
              px={8}
              onClick={handleConfirmDelete}
              loading={loading}
              _hover={{ bg: "primary", opacity: 0.85 }}
            >
              Confirm Delete
            </Button>
          </Stack>
        }
      >
        <Text color="red.500" fontSize={{ base: "15px", sm: "16px" }}>
          This action is irreversible. Your account and all associated data will
          be permanently deleted.
        </Text>
      </CustomDialog>
    </SectionWrapper>
  );
};

export default DeleteAccountSection;
