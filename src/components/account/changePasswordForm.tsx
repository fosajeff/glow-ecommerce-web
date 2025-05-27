import React, { useState } from "react";

import * as Yup from "yup";
import { useFormik } from "formik";
import { passwordChecklist } from "@/utils/constants";
import { toaster } from "@/components/ui/toaster";
import PasswordChecklist from "@/components/shared/passwordChecklist";
import { useMutation } from "@tanstack/react-query";
import { changePasswordFn } from "@/features/auth/authApi";
import { Stack, HStack, Button, Text } from "@chakra-ui/react";
import { MessageDialog } from "../shared/dialog";
import { CustomInput } from "../shared/inputs";

type Props = {
  setIsChangePasswordOpen: (val: boolean) => void;
};

interface IChangePassword {
  password: string;
  newPassword: string;
  confirmPassword: string;
}

const ChangePasswordForm = ({ setIsChangePasswordOpen }: Props) => {
  const [isSuccessful, setIsSuccessful] = useState(false);

  const schema = Yup.object().shape({
    password: Yup.string().required("Password is required"),
    newPassword: Yup.string().required("Password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password")
      .oneOf([Yup.ref("newPassword")], "Password mismatch"),
  });

  const formik = useFormik<IChangePassword>({
    initialValues: {
      password: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IChangePassword) => {
      changePasswordMutation.mutate(values);
    },
  });

  const isPasswordValid = passwordChecklist.every((check) =>
    check.validate(formik.values.newPassword)
  );

  const changePasswordMutation = useMutation({
    mutationFn: (data: any) => changePasswordFn(data),
    onSuccess: () => {
      setIsChangePasswordOpen(false);
      setIsSuccessful(true);
      formik.resetForm();
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Change password failed",
        description: error?.response?.data?.message,
      });
    },
  });
  return (
    <>
      <form onSubmit={formik.handleSubmit} noValidate>
        <Stack spaceY={3} width={"full"}>
          <CustomInput
            fieldRootProps={{
              invalid: formik.touched.password && !!formik.errors.password,
            }}
            formErrorMessage={formik.errors.password}
            required
            label="Old Password"
            inputProps={{
              placeholder: "Enter your current password",
              type: "password",
              required: true,
              ...formik.getFieldProps("password"),
            }}
          />
          <CustomInput
            fieldRootProps={{
              invalid:
                formik.touched.newPassword && !!formik.errors.newPassword,
            }}
            formErrorMessage={formik.errors.newPassword}
            required
            label="New Password"
            inputProps={{
              placeholder: "Enter your new password",
              type: "password",
              required: true,
              ...formik.getFieldProps("newPassword"),
            }}
          />
          <PasswordChecklist password={formik.values.newPassword} />

          <CustomInput
            fieldRootProps={{
              invalid:
                formik.touched.confirmPassword &&
                !!formik.errors.confirmPassword,
            }}
            formErrorMessage={formik.errors.confirmPassword}
            required
            label="Confirm Password"
            inputProps={{
              placeholder: "Confirm your password",
              type: "password",
              required: true,
              ...formik.getFieldProps("confirmPassword"),
            }}
          />

          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              onClick={() => setIsChangePasswordOpen(false)}
            >
              Cancel
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              color={"white"}
              bg={"primary"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              border={"1px solid #1E1E1E4D"}
              disabled={!isPasswordValid}
              loading={changePasswordMutation.isPending}
              loadingText="Changing..."
              type="submit"
            >
              Proceed
            </Button>
          </HStack>
        </Stack>
      </form>

      {/* Success dialog */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={setIsSuccessful}
        title="Password Changed"
        size="md"
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            You have successfully changed your password
          </Text>
          <Button
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
            onClick={() => setIsSuccessful(false)}
          >
            Done
          </Button>
        </Stack>
      </MessageDialog>
    </>
  );
};

export default ChangePasswordForm;
