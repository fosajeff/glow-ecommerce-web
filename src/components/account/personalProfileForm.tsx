import React from "react";
import { useFormik } from "formik";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { personalProfileFn } from "@/features/auth/authApi";
import { toaster } from "../ui/toaster";
import { Stack, HStack, Button, Flex } from "@chakra-ui/react";
import { CustomInput } from "../shared/inputs";
import { useDispatch } from "react-redux";
import { setProfile } from "@/features/auth/authSlice";
import { Customer } from "@/utils/types";

interface IPersonalProfile {
  firstName: string | null;
  lastName: string | null;
  profilePicture: string | null;
  phoneNumber: string | null;
  socialMediaUrl: string | null;
  // facebook: string | null;
  // twitter: string | null;
  // instagram: string | null;
}

type Props = {
  setIsProfileOpen: (val: boolean) => void;
  profileData: Customer;
};

const PersonalProfileForm = ({ setIsProfileOpen, profileData }: Props) => {
  const queryClient = useQueryClient();

  const formik = useFormik<IPersonalProfile>({
    initialValues: {
      firstName: profileData?.firstName || "",
      lastName: profileData?.lastName || "",
      profilePicture: null,
      phoneNumber: profileData?.phoneNumber || null,
      socialMediaUrl: profileData?.socialMediaUrl || null,
      // facebook: profileData?.socialMedia?.facebook || null,
      // twitter: profileData?.socialMedia?.twitter || null,
      // instagram: profileData?.socialMedia?.instagram || null,
    },
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IPersonalProfile) => {
      personalProfileMutation.mutate(values);
    },
  });

  const personalProfileMutation = useMutation({
    mutationFn: (data: any) => personalProfileFn(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toaster.create({
        type: "success",
        title: "Profile updated",
      });

      setIsProfileOpen(false);
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Profile update failed",
        description: error?.response?.data?.message,
      });
    },
  });
  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <Stack spaceY={4}>
        <Flex direction={{ base: "column", md: "row" }} gap={4}>
          <CustomInput
            label="First Name"
            inputProps={{
              placeholder: "Enter first name",
              ...formik.getFieldProps("firstName"),
            }}
          />
          <CustomInput
            label="Last Name"
            inputProps={{
              placeholder: "Enter last name",
              ...formik.getFieldProps("lastName"),
            }}
          />
        </Flex>

        <Flex direction={{ base: "column", md: "row" }} gap={4}>
          <CustomInput
            label="Phone"
            inputProps={{
              type: "tel",
              placeholder: "080xxxxxxxx",
              ...formik.getFieldProps("phoneNumber"),
            }}
          />
          <CustomInput
            label="Social handle"
            inputProps={{
              placeholder: "Enter social handle",
              ...formik.getFieldProps("socialMediaUrl"),
            }}
          />
        </Flex>

        {/* <Flex direction={{ base: "column", md: "row" }} gap={4}>
          <CustomInput
            label="Instagram"
            inputProps={{
              placeholder: "Enter instagram username",
              ...formik.getFieldProps("instagram"),
            }}
          />
          <CustomInput
            label="Twitter"
            inputProps={{
              placeholder: "Enter twitter username",
              ...formik.getFieldProps("twitter"),
            }}
          />
        </Flex> */}

        <HStack gap={4} width="full">
          <Button
            flex={1}
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
            border={"1px solid #1E1E1E4D"}
            onClick={() => setIsProfileOpen(false)}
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
            type="submit"
            loading={personalProfileMutation?.isPending}
            loadingText="Updating profile..."
          >
            Proceed
          </Button>
        </HStack>
      </Stack>
    </form>
  );
};

export default PersonalProfileForm;
