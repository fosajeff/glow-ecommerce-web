"use client";

import AccountMenu from "@/components/account/menu";
import { CustomDialog, MessageDialog } from "@/components/shared/dialog";
import { CustomInput, CustomTextArea } from "@/components/shared/inputs";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { CustomSelect } from "@/components/shared/select";
import {
  Button,
  Flex,
  HStack,
  Menu,
  Portal,
  Skeleton,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { GoPlus } from "react-icons/go";
import { MdDelete, MdMoreHoriz } from "react-icons/md";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createAddressFn,
  deleteAddressFn,
  getAddressesFn,
  setDefaultAddressFn,
  updateAddressFn,
} from "@/features/addresses/addressesApi";
import { toaster } from "@/components/ui/toaster";
import EmptyItem from "@/components/shared/emptyItem";
import { ICustomerAddress } from "@/utils/types";
import { stateOptions } from "@/utils/constants";
import { getBestSellerProductsFn } from "@/features/product/productApi";
import { useCountries } from "@/features/others/useCountries";

type Props = {};

interface IAddress {
  country: string;
  state: string;
  city: string;
  address: string;
  postalCode: string | null;
}

const AddressesSection = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);
  const [currentAddress, setCurrentAddress] = useState<ICustomerAddress>();
  const [processingAddressId, setProcessingAddressId] = useState<string | null>(
    null
  );
  const queryClient = useQueryClient();
  const { countryOptions, isLoading: isCountriesLoading } = useCountries();

  const schema = Yup.object().shape({
    country: Yup.string().required("Country is required"),
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
    // postalCode: Yup.string().required("ZIP code is required"),
    postalCode: Yup.string()
      .when("country", {
        is: "Nigeria",
        then: (schema) => schema.notRequired(),
      })
      .when("country", {
        is: (country: string) => country && country !== "Nigeria",
        then: (schema) => schema.required("Postal code is required"),
      }),
  });

  const formik = useFormik<IAddress>({
    initialValues: {
      country: currentAddress?.country || "",
      state: currentAddress?.state || "",
      city: currentAddress?.city || "",
      address: currentAddress?.address || "",
      postalCode: currentAddress?.postalCode || null,
    },
    enableReinitialize: true,
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values: IAddress) => {
      if (currentAddress) {
        editAddressMutation.mutate({ id: currentAddress?.id, body: values });
      } else addAddressMutation.mutate(values);
    },
  });

  const addAddressMutation = useMutation({
    mutationFn: (data: IAddress) => createAddressFn(data),
    onSuccess: () => {
      formik.resetForm();
      setIsDialogOpen(false);
      toaster.create({
        type: "success",
        title: "Address added successfully",
      });
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Address failed",
        description: error?.response?.data?.message,
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });

  const { data: addressesData, isLoading } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddressesFn,
  });

  const addressesCount = addressesData?.data?.pagination?.total!;

  // Edit Address Mutation
  const editAddressMutation = useMutation({
    mutationFn: updateAddressFn,
    onSuccess: () => {
      toaster.create({
        title: "Address updated successfully",
        type: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      setIsDialogOpen(false);
    },
    onError: (error) => {
      toaster.create({ title: "Failed to update address", type: "error" });
      console.error("Update error:", error);
    },
  });

  // Set Default Address Mutation
  const setDefaultAddressMutation = useMutation({
    mutationFn: setDefaultAddressFn,
    onSuccess: () => {
      toaster.create({ title: "Default address updated", type: "success" });
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
    onError: (error) => {
      toaster.create({ title: "Failed to set default address", type: "error" });
      console.error("Set default error:", error);
    },
  });

  // Delete Address Mutation
  const deleteAddressMutation = useMutation({
    mutationFn: deleteAddressFn,
    onSuccess: () => {
      toaster.create({
        title: "Address deleted successfully",
        type: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      setIsDeleteAccountOpen(false);
    },
    onError: (error) => {
      toaster.create({ title: "Failed to delete address", type: "error" });
      console.error("Delete error:", error);
    },
  });

  // Handler functions
  const handleEditAddress = (address: any) => {
    // Open your edit modal/dialog with the address data
    setCurrentAddress(address);
    setIsDialogOpen(true);
  };

  const handleSetDefault = (addressId: string) => {
    setProcessingAddressId(addressId);
    setDefaultAddressMutation.mutate(
      { id: addressId },
      {
        onSettled: () => {
          setProcessingAddressId(null);
        },
      }
    );
  };

  const handleDeleteAddress = (address: any) => {
    setCurrentAddress(address);
    setIsDeleteAccountOpen(true);
  };

  const onSubmitDelete = () => {
    deleteAddressMutation.mutate({ id: currentAddress?.id as string });
  };

  return (
    <SectionWrapper bg="white">
      <Flex
        gap={{ base: 6, sm: 8, md: 6, lg: 14, "2xl": 44 }}
        direction={{ base: "column", sm: "column", md: "row" }}
        width={"full"}
        py={8}
        align={"flex-start"}
      >
        <AccountMenu />

        <Stack width={"full"} spaceY={4}>
          {isLoading ? (
            Array.from(Array(3)).map((_, i) => (
              <Skeleton
                key={i}
                height={"150px"}
                width={"full"}
                borderRadius={"3xl"}
              />
            ))
          ) : (
            <>
              {addressesData?.data?.data
                ?.sort((a, b) => (b.default ? 1 : -1))
                ?.map((address) => {
                  const isOnlyAddress = addressesCount === 1;

                  const isDefaultAddress = address.default || isOnlyAddress;

                  return (
                    <Stack
                      key={address.id}
                      border={"1px solid #1E1E1E4D"}
                      borderRadius={"3xl"}
                      gap={6}
                      px={{ base: 3, sm: 5 }}
                      py={{ base: 4, sm: 8 }}
                    >
                      <HStack justify={"space-between"}>
                        <Text
                          color={"#1E1E1E"}
                          fontWeight={700}
                          fontSize={{ base: "16px", sm: "20px" }}
                        >
                          {isDefaultAddress ? "Default Address" : "Address"}
                        </Text>

                        <HStack>
                          <Button
                            borderRadius={"3xl"}
                            px={6}
                            color={"#1E1E1E"}
                            fontWeight={600}
                            variant={"outline"}
                            fontSize={{ base: "12px", sm: "16px" }}
                            onClick={() => handleEditAddress(address)}
                          >
                            Edit
                          </Button>

                          {!isDefaultAddress && (
                            <Menu.Root closeOnSelect={false}>
                              <Menu.Trigger asChild>
                                <Button
                                  borderRadius={"3xl"}
                                  px={6}
                                  color={"#1E1E1E"}
                                  fontWeight={600}
                                  variant={"outline"}
                                  fontSize={{ base: "12px", sm: "16px" }}
                                >
                                  <MdMoreHoriz />
                                </Button>
                              </Menu.Trigger>
                              <Portal>
                                <Menu.Positioner>
                                  <Menu.Content>
                                    <Menu.Item value="edit">
                                      <Button
                                        border={"none"}
                                        focusRing={"none"}
                                        color={"#1E1E1E"}
                                        fontWeight={600}
                                        size={"sm"}
                                        variant={"plain"}
                                        fontSize={{ base: "12px", sm: "14px" }}
                                        loading={
                                          setDefaultAddressMutation.isPending &&
                                          processingAddressId === address.id
                                        }
                                        onClick={() =>
                                          handleSetDefault(address.id)
                                        }
                                      >
                                        Set Default
                                      </Button>
                                    </Menu.Item>
                                    <Menu.Item value="delete">
                                      <Button
                                        border={"none"}
                                        focusRing={"none"}
                                        color={"#EE3B3B"}
                                        fontWeight={600}
                                        size={"sm"}
                                        variant={"plain"}
                                        fontSize={{ base: "12px", sm: "16px" }}
                                        onClick={() =>
                                          handleDeleteAddress(address)
                                        }
                                      >
                                        Delete
                                        <MdDelete />
                                      </Button>
                                    </Menu.Item>
                                  </Menu.Content>
                                </Menu.Positioner>
                              </Portal>
                            </Menu.Root>
                          )}
                        </HStack>
                      </HStack>

                      <Flex justify={"space-between"}>
                        <Stack>
                          <HStack gap={6}>
                            <Text
                              fontWeight={500}
                              color={"#1E1E1E"}
                              fontSize={{ base: "14px", sm: "16px" }}
                            >
                              {`${address?.customer?.firstName ?? ""} ${
                                address?.customer?.lastName ?? ""
                              }`}
                            </Text>
                            <Text
                              fontWeight={400}
                              color={"#575757"}
                              fontSize={{ base: "14px", sm: "16px" }}
                            >
                              {`${address?.customer?.phoneNumber ?? ""}`}
                            </Text>
                          </HStack>

                          <Text
                            maxWidth={"313px"}
                            fontWeight={400}
                            color={"#575757"}
                            fontSize={{ base: "14px", sm: "16px" }}
                          >
                            {`${address?.address ?? ""}, ${
                              address?.city ?? ""
                            }, ${address?.state ?? ""}, ${
                              address?.country ?? ""
                            }, ${address?.postalCode ?? ""}`}
                          </Text>
                        </Stack>
                      </Flex>
                    </Stack>
                  );
                })}

              {!isLoading && addressesCount < 1 && (
                <EmptyItem>No shipping address yet!</EmptyItem>
              )}

              <Button
                flex={1}
                borderRadius={"20px"}
                border={"1px solid #1E1E1E4D"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
                variant="outline"
                onClick={() => setIsDialogOpen(true)}
                color={"primary"}
                py={{ base: 2, sm: 3 }}
              >
                {addressesCount > 1 ? "Add another address" : "Add address"}
                <GoPlus />
              </Button>
            </>
          )}
        </Stack>
      </Flex>

      {/* ADD address */}
      <CustomDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Shipping Information"
        size="lg"
        onExitComplete={() => setCurrentAddress(undefined)}
      >
        <form onSubmit={formik.handleSubmit} noValidate>
          <Stack spaceY={4}>
            <Flex gap={6}>
              <CustomSelect
                fieldRootProps={{
                  invalid: formik.touched.country && !!formik.errors.country,
                }}
                formErrorMessage={formik.errors.country}
                options={countryOptions}
                label="Country"
                placeholder="Select country"
                searchPlaceholder="Search country..."
                value={formik.values.country}
                onChange={(value) => formik.setFieldValue("country", value)}
              />

              {formik.values.country == "Nigeria" ? (
                <CustomSelect
                  fieldRootProps={{
                    invalid: formik.touched.state && !!formik.errors.state,
                  }}
                  formErrorMessage={formik.errors.state}
                  options={stateOptions}
                  label="State"
                  placeholder="Select state"
                  searchPlaceholder="Search state..."
                  value={formik.values.state}
                  onChange={(value) => formik.setFieldValue("state", value)}
                />
              ) : (
                <CustomInput
                  fieldRootProps={{
                    invalid: formik.touched.state && !!formik.errors.state,
                  }}
                  formErrorMessage={formik.errors.state}
                  required
                  label="State"
                  inputProps={{
                    placeholder: "Enter state",
                    required: true,
                    ...formik.getFieldProps("state"),
                  }}
                />
              )}
            </Flex>

            <Flex gap={6}>
              <CustomInput
                fieldRootProps={{
                  invalid: formik.touched.city && !!formik.errors.city,
                }}
                formErrorMessage={formik.errors.city}
                required
                label="Town / City"
                inputProps={{
                  placeholder: "Enter town or city",
                  required: true,
                  ...formik.getFieldProps("city"),
                }}
              />
              <CustomInput
                fieldRootProps={{
                  invalid:
                    formik.touched.postalCode && !!formik.errors.postalCode,
                }}
                formErrorMessage={formik.errors.postalCode}
                required={formik.values.country !== "Nigeria"}
                label="ZIP Code"
                inputProps={{
                  placeholder: "Enter ZIP code",
                  required: formik.values.country !== "Nigeria",
                  ...formik.getFieldProps("postalCode"),
                }}
              />
            </Flex>
            <CustomTextArea
              fieldRootProps={{
                invalid: formik.touched.address && !!formik.errors.address,
              }}
              formErrorMessage={formik.errors.address}
              required
              label="Street Address"
              textAreaProps={{
                placeholder: "Enter detailed address",
                required: true,
                height: "100px",
                ...formik.getFieldProps("address"),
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
                onClick={() => setIsDialogOpen(false)}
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
                loading={addAddressMutation.isPending}
                loadingText="Adding address..."
              >
                Proceed
              </Button>
            </HStack>
          </Stack>
        </form>
      </CustomDialog>

      {/* DELETE Address */}
      <MessageDialog
        title="Delete Address?"
        type="none"
        isOpen={isDeleteAccountOpen}
        onOpenChange={() => setIsDeleteAccountOpen(true)}
      >
        <Stack spaceY={4}>
          <Text
            fontWeight={400}
            lineHeight={"24px"}
            fontSize={{ base: "14px", sm: "16px" }}
            textAlign={"center"}
            color={"#575757"}
          >
            Are you sure you want to delete this address?
          </Text>
          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              border={"1px solid #1E1E1E4D"}
              onClick={() => setIsDeleteAccountOpen(false)}
            >
              Cancel
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              color={"white"}
              bg={"#D3031C"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              loading={deleteAddressMutation.isPending}
              onClick={onSubmitDelete}
            >
              Delete Address
            </Button>
          </HStack>
        </Stack>
      </MessageDialog>
    </SectionWrapper>
  );
};

export default AddressesSection;
