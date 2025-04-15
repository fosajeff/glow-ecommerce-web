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
  return (
    <Stack
      width={"full"}
      borderRadius={"3xl"}
      border="0.5px solid #1E1E1E4D"
      p={6}
      gap={0}
      spaceY={2}
    >
      <HStack align={"center"} justify={"space-between"} mb={3}>
        <Rating allowHalf readOnly defaultValue={rating} size={"lg"} />
        <Text color={"#8D8D8D"} fontSize={"16px"} fontWeight={400}>
          {date}
        </Text>
      </HStack>
      <Text color={"#575757"} fontWeight={600} fontSize={"16px"}>
        {reviewer}
      </Text>
      <Text color={"#575757"} fontWeight={400} fontSize={"16px"}>
        {comment}
      </Text>
      {reviewImages && reviewImages?.length > 0 && (
        <Flex gap={3} mt={2}>
          {reviewImages?.map((image, index) => (
            <Image
              key={index}
              src={image}
              alt="review-image"
              width={"100px"}
              height={"100px"}
              borderRadius={"2xl"}
            />
          ))}
        </Flex>
      )}
    </Stack>
  );
};

export default ReviewCard;
