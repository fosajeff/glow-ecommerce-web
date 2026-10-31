"use client";

import AccountMenu from "@/components/account/menu";
import { CustomDialog, MessageDialog } from "@/components/shared/dialog";
import { CustomTextArea } from "@/components/shared/inputs";
import Rating from "@/components/shared/rating";
import SectionWrapper from "@/components/shared/sectionWrapper";
import CustomTag, { getOrderTagValue } from "@/components/shared/tag";
import { useOrder } from "@/features/orders/useOrder";
import {
  Button,
  Field,
  Flex,
  HStack,
  Image,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import moment from "moment";
import React, { useEffect, useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useMutation } from "@tanstack/react-query";
import { postReviewFn } from "@/features/reviews/reviewApi";
import { toaster } from "@/components/ui/toaster";
import { StockSelect } from "@/components/products/selectProduct";
import { Stock } from "@/utils/types";
import ImageUploader from "@/components/shared/imageUploader";
import CustomerReceiptUpload from "@/components/account/customerReceiptUpload";
import { uploadFile } from "@/features/others/uploadFile";

const OrderDetailsSection = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSuccessful, setIsSuccessful] = useState(false);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const { order } = useOrder();

  const schema = Yup.object().shape({
    rating: Yup.number()
      .min(1, "Click a star to rate (1 - 5)")
      .required("Rating is required"),
    review: Yup.string().required("Review is required"),
  });

  const formik = useFormik({
    initialValues: {
      stockId: selectedStock?.id || order?.stocks[0]?.id,
      rating: 0,
      review: "",
      images: [],
    },
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values) => {
      addReveiwMutation.mutate({
        ...values,
        rating: parseInt(values.rating?.toString()),
        stockId: values.stockId,
        review: values.review,
      });
    },
  });

  const addReveiwMutation = useMutation({
    mutationFn: (data: any) => postReviewFn(data),
    onSuccess: () => {
      formik.resetForm();
      setIsDialogOpen(false);
      setIsSuccessful(true);
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Review failed",
        description: error?.response?.data?.message,
      });
    },
  });

  const handlePictureUpload = useMutation<string[], Error, File[]>({
    mutationFn: async (vals: File[]) => {
      const resp = await Promise.all(vals.map((val) => uploadFile(val)));
      const newUrls = resp.map((x) => x);

      const updatedUrls = [...formik.values.images, ...newUrls];
      formik.setFieldValue("images", updatedUrls);

      return newUrls;
    },
  });

  // Update stockId when selectedStock changes
  useEffect(() => {
    if (selectedStock?.id) {
      formik.setFieldValue("stockId", selectedStock.id);
    }
  }, [selectedStock]);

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
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={4}
            p={{ base: 3, sm: 5 }}
          >
            <Flex align={"flex-start"} justify={"space-between"}>
              <Stack gap={0} spaceY={{ base: 2, sm: 0 }}>
                <Text
                  color={"#575757"}
                  fontWeight={700}
                  fontSize={{ base: "12px", sm: "16px" }}
                >
                  Order ID: <Text as={"span"}>{order?.orderNumber}</Text>
                </Text>
                <HStack gap={8}>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "12px", sm: "14px" }}
                  >
                    Placed on: {moment(order?.createdAt).format("MMM D, YYYY")}
                  </Text>

                  <CustomTag value={getOrderTagValue(order)} />
                </HStack>
              </Stack>
              {order?.shippingStatus === "DELIVERED" && (
                <Button
                  borderRadius={"20px"}
                  color={"white"}
                  bg={"primary"}
                  fontWeight={500}
                  onClick={() => setIsDialogOpen(true)}
                  fontSize={{ base: "12px", sm: "14px" }}
                  height={"auto"}
                  py={{ base: 1, sm: 2 }}
                >
                  Write Review
                </Button>
              )}
            </Flex>
            <Separator />
            <Stack gap={6}>
              {order?.stocks?.map((stock) => (
                <Flex key={stock?.stock_id} gap={4}>
                  <Image
                    src={stock?.images[0]}
                    alt={stock?.name}
                    width={"62px"}
                    height={"60px"}
                    borderRadius={"10px"}
                  />
                  <Stack width={"full"} spaceY={0}>
                    <Text
                      color={"#575757"}
                      fontWeight={400}
                      fontSize={{ base: "14px", sm: "16px" }}
                      lineHeight={{ base: "16px", sm: "24px" }}
                    >
                      {stock?.name}
                    </Text>

                    <HStack gap={6}>
                      <Text
                        color={"#1E1E1E"}
                        fontWeight={600}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        {" "}
                        ₦{stock?.price?.toLocaleString()}
                      </Text>
                      <Text
                        color={"#575757"}
                        fontWeight={500}
                        fontSize={{ base: "14px", sm: "16px" }}
                      >
                        x {stock?.quantity}
                      </Text>
                    </HStack>
                  </Stack>
                </Flex>
              ))}
              {/* <Flex gap={4}>
                <Image
                  src={"/product2.webp"}
                  width={"62px"}
                  height={"60px"}
                  borderRadius={"10px"}
                />
                <Stack width={"full"} spaceY={0}>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                    lineHeight={{ base: "16px", sm: "24px" }}
                  >
                    Small Brightening Milk Glowing Soap
                  </Text>

                  <HStack gap={6}>
                    <Text
                      color={"#1E1E1E"}
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {" "}
                      ₦14,000
                    </Text>
                    <Text
                      color={"#575757"}
                      fontWeight={500}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      x 2
                    </Text>
                  </HStack>
                </Stack>
              </Flex>
              <Flex gap={4}>
                <Image
                  src={"/product2.webp"}
                  width={"62px"}
                  height={"60px"}
                  borderRadius={"10px"}
                />
                <Stack width={"full"} spaceY={0}>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                    lineHeight={{ base: "16px", sm: "24px" }}
                  >
                    Small Brightening Milk Glowing Soap
                  </Text>

                  <HStack gap={6}>
                    <Text
                      color={"#1E1E1E"}
                      fontWeight={600}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      {" "}
                      ₦14,000
                    </Text>
                    <Text
                      color={"#575757"}
                      fontWeight={500}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      x 2
                    </Text>
                  </HStack>
                </Stack>
              </Flex> */}
            </Stack>
          </Stack>

          {/* Payment method */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={4}
            p={{ base: 3, sm: 5 }}
          >
            <Stack gap={0} spaceY={0}>
              <Text
                color={"#575757"}
                fontWeight={700}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Payment Method
              </Text>
              <Text
                color={"#575757"}
                fontWeight={400}
                fontSize={{ base: "14px", sm: "14px" }}
              >
                {order?.paymentMethod}
              </Text>
            </Stack>

            {order?.paymentMethod === "DIRECT_TRANSFER" &&
              order?.status === "BOOKED" && (
                <>
                  <Separator />
                  <CustomerReceiptUpload order={order} />
                </>
              )}

            <Separator />
            <Stack gap={4} maxWidth={"207px"}>
              <HStack>
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Items Total:
                </Text>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={500}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  ₦{order?.amount?.toLocaleString()}
                </Text>
              </HStack>
              <HStack>
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Delivery Fees:
                </Text>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={500}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  ₦{order?.deliveryAmount?.toLocaleString()}
                </Text>
              </HStack>
              {(order?.discount as number) > 0 && (
                <HStack>
                  <Text
                    color={"#575757"}
                    fontWeight={400}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    Discount:
                  </Text>
                  <Text
                    color={"#1e1e1e"}
                    fontWeight={500}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    ₦{order?.discount.toLocaleString()}
                  </Text>
                </HStack>
              )}
              <Separator />
              <HStack>
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Total:
                </Text>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={500}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  ₦{order?.totalAmount?.toLocaleString()}
                </Text>
              </HStack>
            </Stack>
          </Stack>

          {/* Delivery Option */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={4}
            p={{ base: 3, sm: 5 }}
          >
            <Stack gap={0} spaceY={0}>
              <Text
                color={"#575757"}
                fontWeight={700}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Delivery Option
              </Text>
              <Text
                color={"#575757"}
                fontWeight={400}
                fontSize={{ base: "14px", sm: "14px" }}
              >
                {order?.deliveryType}
              </Text>
            </Stack>

            <Separator />
            <Stack gap={4} maxWidth={"310px"}>
              <HStack>
                <Text
                  color={"#1e1e1e"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Shipped to
                </Text>
                -
                <Text
                  color={"#1e1e1e"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  {`${order?.customer?.firstName || ""} ${
                    order?.customer?.lastName || ""
                  }`}
                </Text>
              </HStack>

              {order?.customer?.address && (
                <Text
                  color={"#575757"}
                  fontWeight={400}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  {`${order?.customer?.address || ""}, ${
                    order?.customer?.city || ""
                  }, ${order?.customer?.state || ""}, ${
                    order?.customer?.country || ""
                  }`}
                </Text>
              )}
            </Stack>
          </Stack>
        </Stack>
      </Flex>

      {/* REVIEW CARD */}
      <CustomDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Reviews"
        scrollBehavior="outside"
        size="lg"
      >
        <form onSubmit={formik.handleSubmit} noValidate>
          <Stack spaceY={4}>
            <StockSelect
              stocks={order?.stocks || []}
              defaultValue={order?.stocks?.[0]?.stock_id}
              onStockSelect={setSelectedStock}
            />
            <Field.Root
              required
              invalid={formik.touched.rating && !!formik.errors.rating}
            >
              <Field.Label>Rating</Field.Label>
              <Rating size={"lg"} {...formik.getFieldProps("rating")} />
              <Field.ErrorText>{formik.errors.rating}</Field.ErrorText>
            </Field.Root>

            <CustomTextArea
              fieldRootProps={{
                invalid: formik.touched.review && !!formik.errors.review,
              }}
              formErrorMessage={formik.errors.review}
              required
              textAreaProps={{
                placeholder: "Enter your review",
                height: "200px",
                required: true,
                ...formik.getFieldProps("review"),
              }}
            />

            <Stack>
              <Text color={"#575757"} fontSize={"14px"}>
                Add photos or video to your review
              </Text>

              <ImageUploader
                uploadMutation={handlePictureUpload}
                images={formik.values.images}
                onImagesChange={(newImages) =>
                  formik.setFieldValue("images", newImages)
                }
              />
            </Stack>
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
                loading={addReveiwMutation.isPending}
                loadingText="Submitting review..."
              >
                Submit
              </Button>
            </HStack>
          </Stack>
        </form>
      </CustomDialog>

      {/* SUCCESSFUL REVIEW  */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={() => setIsSuccessful(false)}
        type="success"
        title="Review Submitted"
      >
        <Text fontSize={"18px"} textAlign={"center"}>
          Thank you for your feedback!
        </Text>
      </MessageDialog>
    </SectionWrapper>
  );
};

export default OrderDetailsSection;
