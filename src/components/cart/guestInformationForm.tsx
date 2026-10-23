"use client";

import { GuestCustomer } from "@/utils/types";
import { Stack, Text, Grid, GridItem, Button, HStack } from "@chakra-ui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { CustomInput, CustomTextArea } from "../shared/inputs";
import { useState, useEffect, useCallback, useMemo, memo, useRef } from "react";
import { CustomSelect } from "../shared/select";
import TurnstileWidget from "../shared/turnstileWidget";
import { toaster } from "@/components/ui/toaster";
import { stateOptions as nigerianStateOptions } from "@/utils/constants";
import { useCountries } from "@/features/others/useCountries";

interface GuestInformationFormProps {
  onSubmit: (data: GuestCustomer, turnstileToken: string | null) => void;
  isLoading?: boolean;
  disabled?: boolean;
  stockError?: string | null;
  initialData?: GuestCustomer | null;
}

// Move validation schema outside component to prevent recreation
const guestCheckoutValidationSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  lastName: Yup.string()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phoneNumber: Yup.string()
    .min(10, "Phone number must be at least 10 digits")
    .required("Phone number is required"),
  socialMediaHandle: Yup.string()
    .min(2, "Social media handle must be at least 2 characters")
    .required("Social media handle is required"),
  country: Yup.string().required("Country is required"),
  state: Yup.string().required("State is required"),
  city: Yup.string().required("City is required"),
  streetAddress: Yup.string()
    .min(10, "Please provide a detailed address")
    .required("Address is required"),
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

const GuestInformationForm = memo(
  ({
    onSubmit,
    isLoading = false,
    disabled = false,
    stockError = null,
    initialData = null,
  }: GuestInformationFormProps) => {
    const [stateOptions, setStateOptions] = useState(nigerianStateOptions);
    const { countryOptions, isLoading: isCountriesLoading } = useCountries();
    const turnstileTokenRef = useRef<string | null>(null);
    const handleTurnstileToken = useCallback((token: string | null) => {
      turnstileTokenRef.current = token;
    }, []);

    // Memoize initial values to prevent formik recreation
    const initialValues = useMemo(
      () => ({
        firstName: initialData?.firstName || "",
        lastName: initialData?.lastName || "",
        email: initialData?.email || "",
        phoneNumber: initialData?.phoneNumber || "",
        socialMediaHandle: initialData?.socialMediaHandle || "",
        country: initialData?.country || "Nigeria",
        streetAddress: initialData?.streetAddress || "",
        postalCode: initialData?.postalCode || "",
        city: initialData?.city || "",
        state: initialData?.state || "",
      }),
      [initialData],
    );

    const formik = useFormik<GuestCustomer>({
      initialValues,
      validationSchema: guestCheckoutValidationSchema,
      validateOnChange: false, // Disable validation on every change for better performance
      validateOnBlur: false, // Disable validation on blur for even better performance
      validateOnMount: false, // Disable validation on mount
      enableReinitialize: true, // Allow form to reinitialize when initialValues change
      onSubmit: async (values) => {
        // Only validate on submit
        try {
          await guestCheckoutValidationSchema.validate(values, {
            abortEarly: false,
          });
          onSubmit(values, turnstileTokenRef.current);
        } catch (error: any) {
          // Set formik errors if validation fails
          if (error.inner) {
            const errors: any = {};
            error.inner.forEach((err: any) => {
              errors[err.path] = err.message;
            });
            formik.setErrors(errors);
          }
        }
      },
    });

    // Update state options when country changes
    useEffect(() => {
      if (formik.values.country === "Nigeria") {
        setStateOptions(nigerianStateOptions);
      } else {
        setStateOptions([]);
        if (formik.values.state) {
          formik.setFieldValue("state", "");
        }
      }
    }, [formik.values.country]);

    const handleCountryChange = useCallback((e: any) => {
      // Handle both event object (from regular input) and direct value (from CustomSelect)
      const newCountry = e?.target?.value || e;

      // Update country value
      formik.setFieldValue("country", newCountry);

      // Reset state when country changes to non-Nigeria
      if (newCountry !== "Nigeria") {
        formik.setFieldValue("state", "");
      }
    }, []);

    // Memoize postal code field props to prevent unnecessary re-renders
    const postalCodeProps = useMemo(() => {
      const isNigeria = formik.values.country === "Nigeria";
      return {
        required: !isNigeria,
        label: isNigeria ? "Postal Code (Optional)" : "Postal Code",
        placeholder: isNigeria ? "Postal code (optional)" : "Enter postal code",
      };
    }, [formik.values.country]);

    // Memoize state change handler
    const handleStateChange = useCallback((value: string) => {
      formik.setFieldValue("state", value);
    }, []);

    const handleSubmit = useCallback(
      (e: React.FormEvent) => {
        e.preventDefault();
        if (disabled) return;
        formik.handleSubmit();
      },
      [disabled],
    );

    return (
      <Stack
        border="1px solid #1E1E1E4D"
        borderRadius="3xl"
        gap={6}
        px={{ base: 4, sm: 5 }}
        py={{ base: 6, sm: 8 }}
        width="100%"
        maxW="100%"
      >
        <HStack justify="space-between">
          <Text
            color="#1E1E1E"
            fontWeight={700}
            fontSize={{ base: "18px", sm: "20px" }}
          >
            Billing Details
          </Text>
          <Text color="#575757" fontSize={{ base: "12px", sm: "14px" }}>
            * Required fields
          </Text>
        </HStack>

        <form onSubmit={handleSubmit} noValidate>
          <Stack gap={{ base: 3, sm: 4 }}>
            {/* Name Fields */}
            <Grid
              templateColumns={{ base: "1fr", sm: "1fr 1fr" }}
              gap={{ base: 3, sm: 4 }}
            >
              <GridItem>
                <CustomInput
                  fieldRootProps={{
                    invalid:
                      formik.touched.firstName && !!formik.errors.firstName,
                  }}
                  formErrorMessage={formik.errors.firstName}
                  required
                  label="First Name"
                  inputProps={{
                    placeholder: "Enter your first name",
                    name: "firstName",
                    value: formik.values.firstName,
                    onChange: formik.handleChange,
                  }}
                />
              </GridItem>
              <GridItem>
                <CustomInput
                  fieldRootProps={{
                    invalid:
                      formik.touched.lastName && !!formik.errors.lastName,
                  }}
                  formErrorMessage={formik.errors.lastName}
                  required
                  label="Last Name"
                  inputProps={{
                    placeholder: "Enter your last name",
                    name: "lastName",
                    value: formik.values.lastName,
                    onChange: formik.handleChange,
                  }}
                />
              </GridItem>
            </Grid>

            {/* Contact Fields */}
            <Grid
              templateColumns={{ base: "1fr", sm: "1fr 1fr" }}
              gap={{ base: 3, sm: 4 }}
            >
              <GridItem>
                <CustomInput
                  fieldRootProps={{
                    invalid: formik.touched.email && !!formik.errors.email,
                  }}
                  formErrorMessage={formik.errors.email}
                  required
                  label="Email Address"
                  inputProps={{
                    type: "email",
                    placeholder: "Enter your email address",
                    name: "email",
                    value: formik.values.email,
                    onChange: formik.handleChange,
                  }}
                />
              </GridItem>
              <GridItem>
                <CustomInput
                  fieldRootProps={{
                    invalid:
                      formik.touched.phoneNumber && !!formik.errors.phoneNumber,
                  }}
                  formErrorMessage={formik.errors.phoneNumber}
                  required
                  label="Phone Number"
                  inputProps={{
                    type: "tel",
                    placeholder: "Enter your phone number",
                    name: "phoneNumber",
                    value: formik.values.phoneNumber,
                    onChange: formik.handleChange,
                  }}
                />
              </GridItem>
            </Grid>

            {/* Social Media Handle (Required) */}
            <CustomInput
              fieldRootProps={{
                invalid:
                  formik.touched.socialMediaHandle &&
                  !!formik.errors.socialMediaHandle,
              }}
              formErrorMessage={formik.errors.socialMediaHandle}
              required
              label="Social Media Handle"
              inputProps={{
                placeholder: "e.g., @yourusername",
                name: "socialMediaHandle",
                value: formik.values.socialMediaHandle,
                onChange: formik.handleChange,
              }}
            />

            {/* Location Fields */}
            <Grid
              templateColumns={{ base: "1fr", sm: "1fr 1fr" }}
              gap={{ base: 3, sm: 4 }}
            >
              <GridItem>
                <CustomSelect
                  fieldRootProps={{
                    invalid: formik.touched.country && !!formik.errors.country,
                  }}
                  formErrorMessage={formik.errors.country}
                  required
                  label="Country"
                  placeholder="Select country"
                  value={formik.values.country}
                  onChange={handleCountryChange}
                  options={countryOptions}
                />
              </GridItem>
              <GridItem>
                {formik.values.country === "Nigeria" ? (
                  <CustomSelect
                    key="nigeria-state-select"
                    fieldRootProps={{
                      invalid: formik.touched.state && !!formik.errors.state,
                    }}
                    formErrorMessage={formik.errors.state}
                    required
                    label="State"
                    placeholder="Select state"
                    value={formik.values.state}
                    onChange={handleStateChange}
                    options={stateOptions}
                  />
                ) : (
                  <CustomInput
                    key="other-state-input"
                    fieldRootProps={{
                      invalid: formik.touched.state && !!formik.errors.state,
                    }}
                    formErrorMessage={formik.errors.state}
                    required
                    label="State/Province"
                    inputProps={{
                      placeholder: "Enter state or province",
                      name: "state",
                      value: formik.values.state,
                      onChange: formik.handleChange,
                    }}
                  />
                )}
              </GridItem>
            </Grid>

            <Grid
              templateColumns={{ base: "1fr", sm: "1fr 1fr" }}
              gap={{ base: 3, sm: 4 }}
            >
              <GridItem>
                <CustomInput
                  fieldRootProps={{
                    invalid: formik.touched.city && !!formik.errors.city,
                  }}
                  formErrorMessage={formik.errors.city}
                  required
                  label="City"
                  inputProps={{
                    placeholder: "Enter your city",
                    name: "city",
                    value: formik.values.city,
                    onChange: formik.handleChange,
                  }}
                />
              </GridItem>
              <GridItem>
                <CustomInput
                  key={`postal-${formik.values.country}`}
                  fieldRootProps={{
                    invalid:
                      formik.touched.postalCode && !!formik.errors.postalCode,
                  }}
                  formErrorMessage={formik.errors.postalCode}
                  required={postalCodeProps.required}
                  label={postalCodeProps.label}
                  inputProps={{
                    placeholder: postalCodeProps.placeholder,
                    name: "postalCode",
                    value: formik.values.postalCode,
                    onChange: formik.handleChange,
                  }}
                />
              </GridItem>
            </Grid>

            {/* Address Field */}
            <CustomTextArea
              fieldRootProps={{
                invalid:
                  formik.touched.streetAddress && !!formik.errors.streetAddress,
              }}
              formErrorMessage={formik.errors.streetAddress}
              required
              label="Street Address"
              textAreaProps={{
                placeholder:
                  "Enter your detailed address (street, house number, landmarks, etc.)",
                height: "100px",
                name: "streetAddress",
                value: formik.values.streetAddress,
                onChange: formik.handleChange,
              }}
            />

            {/* Insufficient stock error */}
            {stockError && (
              <Text
                color="red.500"
                fontSize="sm"
                fontWeight={500}
                bg="red.50"
                border="1px solid"
                borderColor="red.200"
                borderRadius="xl"
                px={4}
                py={3}
              >
                {stockError}
              </Text>
            )}

            <TurnstileWidget onToken={handleTurnstileToken} />

            {/* Submit Button */}
            <Button
              type="submit"
              borderRadius="3xl"
              color="white"
              bg="primary"
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              loading={isLoading}
              loadingText="Saving information..."
              disabled={disabled}
              _disabled={{
                cursor: "not-allowed",
                bgColor: "#b5b7b6",
                pointerEvents: "none",
              }}
              mt={{ base: 4, sm: 6 }}
              size={{ base: "md", sm: "lg" }}
              width="100%"
            >
              Save Information & Continue
            </Button>
          </Stack>
        </form>
      </Stack>
    );
  },
);

// Add display name for debugging
GuestInformationForm.displayName = "GuestInformationForm";

export default GuestInformationForm;
