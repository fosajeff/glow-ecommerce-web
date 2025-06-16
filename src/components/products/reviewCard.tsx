import { HStack, Image, Stack, Text, Flex } from "@chakra-ui/react";
import React from "react";
import Rating from "../shared/rating";

interface Props {
  reviewer: string;
  rating: number;
  comment: string;
  date: string;
  reviewImages?: string[];
}

const ReviewCard = ({
  reviewer,
  comment,
  rating,
  date,
  reviewImages,
}: Props) => {
  console.log(reviewImages);
  return (
    <Stack
      width={"full"}
      borderRadius={"3xl"}
      border="0.5px solid #1E1E1E4D"
      p={{ base: 3, sm: 6 }}
      gap={0}
      spaceY={2}
    >
      <HStack align={"center"} justify={"space-between"} mb={3}>
        <Rating allowHalf readOnly defaultValue={rating} size={"lg"} />
        <Text
          color={"#8D8D8D"}
          fontSize={{ base: "14px", sm: "16px" }}
          fontWeight={400}
        >
          {date}
        </Text>
      </HStack>
      <Text
        color={"#575757"}
        fontWeight={600}
        fontSize={{ base: "14px", sm: "16px" }}
      >
        {reviewer}
      </Text>
      <Text
        color={"#575757"}
        fontWeight={400}
        fontSize={{ base: "14px", sm: "16px" }}
      >
        {comment}
      </Text>
      {reviewImages && reviewImages?.length > 0 && (
        <Flex gap={3} mt={2}>
          {reviewImages?.map((image, index) => {
            console.log(image);
            return (
              <Image
                key={index}
                src={image}
                alt="review-image"
                width={{ base: "60px", sm: "100px" }}
                height={{ base: "60px", sm: "100px" }}
                borderRadius={{ base: "xl", md: "2xl" }}
              />
            );
          })}
        </Flex>
      )}
    </Stack>
  );
};

export default ReviewCard;
