import { uploadImage } from "./otherApi";
import { uploadImageToS3 } from "./s3Upload";

export async function uploadFile(file: File, folder?: string) {
  if (process.env.NEXT_PUBLIC_NODE_ENV === "development") {
    // Local dev upload
    return uploadImage(file);
  } else {
    // Production upload
    return uploadImageToS3(file, folder as string);
  }
}
