"use client";

import { useRef, useState } from "react";
import { Box, Button, Text } from "@chakra-ui/react";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { toaster } from "@/components/ui/toaster";
import { uploadFileToBackend } from "@/features/others/uploadFile";
import { addCustomerReceiptFn } from "@/features/orders/orderApi";
import { setOrder } from "@/features/orders/orderSlice";
import { Order } from "@/utils/types";

// Same rules and wording as the guest manage-booking page
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
];

const CustomerReceiptUpload = ({ order }: { order: Order }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const addReceiptMutation = useMutation({
    mutationFn: (receiptUrl: string) =>
      addCustomerReceiptFn(order.id, receiptUrl),
    onSuccess: (response) => {
      if (response?.data) dispatch(setOrder({ ...order, ...response.data }));
      toaster.create({
        type: "success",
        title: "Receipt updated",
        description: "Your payment receipt has been updated successfully.",
      });
    },
    onError: (error: any) => {
      toaster.create({
        type: "error",
        title: "Failed to update receipt",
        description: error?.response?.data?.message || "Please try again.",
      });
    },
  });

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toaster.create({
        type: "error",
        title: "Invalid file type",
        description: "Please upload a JPG, PNG, WEBP or PDF file.",
      });
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      toaster.create({
        type: "error",
        title: "File too large",
        description: "Receipt must be under 1MB.",
      });
      return;
    }

    try {
      setIsUploading(true);
      const receiptUrl = await uploadFileToBackend(file, "receipts", true);
      addReceiptMutation.mutate(receiptUrl);
    } catch {
      toaster.create({
        type: "error",
        title: "Receipt upload failed",
        description: "Failed to upload receipt. Please try again.",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <Box>
      <Text color={"#575757"} fontWeight={700} fontSize={{ base: "14px", sm: "16px" }} mb={2}>
        Payment Receipt
      </Text>
      <Text fontSize="sm" color="#575757" mb={3}>
        {order.receiptUrl
          ? "You've already uploaded a receipt. Upload a new one below to replace it."
          : "Upload your payment receipt so we can confirm your order."}
      </Text>
      {order.receiptUrl && (
        <Text fontSize="sm" mb={3}>
          <a
            href={order.receiptUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--chakra-colors-primary)" }}
          >
            View current receipt
          </a>
        </Text>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp,application/pdf"
        style={{ display: "none" }}
        onChange={handleFileSelect}
      />
      <Button
        variant="outline"
        borderRadius="3xl"
        loading={isUploading || addReceiptMutation.isPending}
        loadingText="Uploading..."
        onClick={() => fileInputRef.current?.click()}
      >
        {order.receiptUrl ? "Upload New Receipt" : "Upload Receipt"}
      </Button>
    </Box>
  );
};

export default CustomerReceiptUpload;
