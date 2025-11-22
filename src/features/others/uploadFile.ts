import API from "@/utils/axios";
import { GenericResponse } from "@/utils/types";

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

/**
 * Unified file upload function that routes to appropriate backend endpoint
 * @param file - The file to upload
 * @param options - Upload options including folder and user type
 * @returns Promise<string> - The uploaded file URL
 */
export const uploadFile = async (
  file: File,
  options?: {
    folder?: string;
    isGuestUpload?: boolean;
  }
): Promise<string> => {
  const { folder = "receipts", isGuestUpload = false } = options || {};

  // Use public endpoint for guest uploads, admin endpoint for authenticated users
  return await uploadFileToBackend(file, folder, isGuestUpload);
};
