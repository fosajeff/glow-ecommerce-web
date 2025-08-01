import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const region = process.env.NEXT_PUBLIC_AWS_REGION as string;
const bucketName = process.env.NEXT_PUBLIC_S3_BUCKET_NAME as string;
const accessKeyId = process.env.NEXT_PUBLIC_AWS_ACCESS_KEY_ID as string;
const secretAccessKey = process.env.NEXT_PUBLIC_AWS_SECRET_ACCESS_KEY as string;
const isProduction = process.env.NEXT_PUBLIC_NODE_ENV === "production";

const s3Client = new S3Client({
  region,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

const getFileName = (file: File | any, folder: string) => {
  let fileName;
  const parentFolder = isProduction ? "prod" : "dev";

  // Case 1: File is Base64 (string)
  if (typeof file === "string" && file.startsWith("data:image/")) {
    const extension = file.split(";")[0].split("/")[1]; // Extract extension (e.g., 'jpeg')
    fileName = `${parentFolder}/uploads/${folder}/${Date.now()}-image.${extension}`;
  }
  // Case 2: File is an object (e.g., from file input)
  else if (file?.name) {
    fileName = `${parentFolder}/uploads/${folder}/${Date.now()}-${file.name.replace(
      /\s+/g,
      "-"
    )}`;
  }
  // Fallback (invalid file)
  else {
    throw new Error("Invalid file format");
  }

  return fileName;
};

export const uploadImageToS3 = async (
  file: File | any,
  folder: string
): Promise<string> => {
  try {
    const fileName = getFileName(file, folder);

    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: fileName,
      ContentType: file.type,
      // ACL: "public-read" // ❌ Do not include this — your bucket disables ACLs
    });

    const signedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 3600,
    });

    const response = await fetch(signedUrl, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to upload file: ${response.statusText}`);
    }

    // This assumes the object is public. If not, use CloudFront or signed URLs
    const image = `https://${bucketName}.s3.${region}.amazonaws.com/${fileName}`;
    console.log(image);

    return image;
  } catch (error) {
    console.error("Error uploading to S3:", error);
    throw error;
  }
};
