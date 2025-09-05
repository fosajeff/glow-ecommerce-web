import { uploadFileToBackend } from "./otherApi";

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
