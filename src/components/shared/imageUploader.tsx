import { UseMutationResult } from "@tanstack/react-query";
import { Flex, Button, Box, Image, IconButton } from "@chakra-ui/react";
import { HiOutlinePlus, HiOutlineX } from "react-icons/hi";
import { useRef } from "react";
import { toaster } from "../ui/toaster";

interface ImageUploaderProps {
  images: string[];
  onImagesChange: (imageUrls: string[]) => void;
  uploadMutation: UseMutationResult<string[], Error, File[], unknown>;
}

const ImageUploader = ({
  images,
  onImagesChange,
  uploadMutation,
}: ImageUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remainingSlots = 4 - images.length;
    if (files.length > remainingSlots) {
      toaster.create({
        title: "Maximum images exceeded",
        description: `You can only upload ${remainingSlots} more image(s).`,
        type: "warning",
        duration: 5000,
      });
      return;
    }

    const filesToUpload = Array.from(files).slice(0, remainingSlots);
    uploadMutation.mutate(filesToUpload);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemoveImage = (index: number) => {
    const newUrls = images.filter((_, i) => i !== index);
    onImagesChange(newUrls);
  };

  return (
    <Flex gap={4} flexWrap="wrap" align="center">
      {images.map((url, index) => (
        <Box key={index} position="relative">
          <Image
            src={url}
            alt={`Uploaded ${index + 1}`}
            width="80px"
            height="80px"
            borderRadius="2xl"
            objectFit="cover"
          />
          <IconButton
            aria-label="Remove image"
            size="xs"
            position="absolute"
            top={-2}
            right={-2}
            borderRadius="full"
            colorScheme="red"
            onClick={() => handleRemoveImage(index)}
          >
            <HiOutlineX />
          </IconButton>
        </Box>
      ))}

      {images.length < 4 && (
        <>
          <Button
            width="80px"
            height="80px"
            borderRadius="2xl"
            bg="secondary"
            color="primary"
            onClick={handleUploadClick}
            loading={uploadMutation.isPending}
            disabled={uploadMutation.isPending}
          >
            <HiOutlinePlus size="24px" />
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
            accept="image/*"
            multiple
          />
        </>
      )}
    </Flex>
  );
};

export default ImageUploader;
