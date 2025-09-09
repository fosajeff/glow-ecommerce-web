import API from "@/utils/axios";
import { createHash } from "crypto";

import { IContactUsPayload, GenericResponse } from "@/utils/types";

export const contactUsFn = async (payload: IContactUsPayload) => {
  const response = await API.post<GenericResponse<any>>(`/contact-us`, payload);
  return response.data;
};

export const subscribeNewsletterFn = async (payload: { email: string }) => {
  const response = await API.post<GenericResponse<any>>(
    `/newsletters/subscribe`,
    payload
  );
  return response.data;
};

export const unSubscribeNewsletterFn = async (payload: { email: string }) => {
  const response = await API.post<GenericResponse<any>>(
    `/newsletters/unsubscribe`,
    payload
  );
  return response.data;
};

const generateSignature = (
  params: Record<string, string>,
  apiSecret: string
) => {
  // Sort parameters alphabetically
  const sortedParams = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  // Generate SHA-256 signature
  return createHash("sha256")
    .update(sortedParams + apiSecret)
    .digest("hex");
};

export const uploadImage = async (file: any): Promise<string> => {
  try {
    const apiKey = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY;
    const apiSecret = process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET as string;
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    const timestamp = Math.round(new Date().getTime() / 1000).toString();

    // Parameters for the signature
    const params = {
      timestamp,
      upload_preset: "jenny_glow", // Your upload preset
      public_id: process.env.NEXT_PUBLIC_CLOUDINARY_API_PID as string, // Include the public ID
    };

    // Generate the signature
    const signature = generateSignature(params, apiSecret);

    // Create FormData for the upload request
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", params.upload_preset);
    formData.append("public_id", params.public_id);
    formData.append("timestamp", params.timestamp);
    formData.append("signature", signature);
    formData.append("api_key", apiKey as string);

    // Send the upload request to Cloudinary
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (data.secure_url) {
      return data.secure_url; // Return the uploaded image URL
    } else {
      throw new Error(data.error?.message || "Failed to upload image");
    }
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};

/**
 * Upload file to backend API endpoint
 */
export const uploadFileToBackend = async (
  file: File,
  folder: string = "receipts",
  usePublicEndpoint: boolean = true
): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const endpoint = usePublicEndpoint ? "/upload/public" : "/upload/single";
    const response = await API.post<GenericResponse<{ url: string }>>(
      `${endpoint}?folder=${folder}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (response.data?.success && response.data?.data?.url) {
      return response.data.data.url;
    } else {
      throw new Error(response.data?.message || "Failed to upload file");
    }
  } catch (error) {
    console.error("Error uploading file to backend:", error);
    throw error;
  }
};
