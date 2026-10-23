"use client";

import { Box, Button, Flex, Image, Stack, Text } from "@chakra-ui/react";
import React from "react";
import { GoArrowRight } from "react-icons/go";

interface Props {
  title: string;
  address: string;
  location: string;
  mapEmbedUrl?: string | null;
}

const Store = ({ title, address, mapEmbedUrl }: Props) => {
  return (
    <Flex
      direction={{ base: "column", md: "row" }}
      gap={{ base: 4, md: 8 }}
      width={"full"}
      justify={"space-between"}
    >
      <Stack maxWidth={"350px"}>
        <Text
          fontSize={{ base: "20px", sm: "24px", md: "28px" }}
          fontWeight={400}
          fontFamily={"var(--font-dm-serif-display)"}
          color={"#3E3E3E"}
        >
          {title}
        </Text>

        <Text
          fontWeight={"400"}
          fontSize={{ base: "14px", md: "16px" }}
          color={"#575757"}
        >
          {address}
        </Text>
        <Stack mt={"auto"} hideBelow={"md"}>
          <Button
            bgColor={"white"}
            borderColor={"#1E1E1E80"}
            color={"#1E1E1E"}
            width={"fit-content"}
            borderRadius={"3xl"}
            onClick={() =>
              window.open(
                `https://www.openstreetmap.org/search?query=${encodeURIComponent(
                  address
                )}`,
                "_blank"
              )
            }
          >
            View in map <GoArrowRight />
          </Button>
        </Stack>
      </Stack>
      {/* <Box>
        <Image
          src="/map.png"
          width={{ base: "full", md: "400px" }}
          height="200px"
          borderRadius={"2xl"}
          objectFit={"cover"}
        />
      </Box> */}
      {mapEmbedUrl && (
        <Box>
          <iframe
            title={`${title} map`}
            width="400"
            height="200"
            style={{ borderRadius: "16px", border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src={mapEmbedUrl}
          />
        </Box>
      )}

      <Button
        bgColor={"white"}
        borderColor={"#1E1E1E80"}
        color={"#1E1E1E"}
        width={"fit-content"}
        borderRadius={"3xl"}
        hideFrom={"md"}
        onClick={() =>
          window.open(
            `https://www.openstreetmap.org/search?query=${encodeURIComponent(
              address
            )}`,
            "_blank"
          )
        }
      >
        View in map <GoArrowRight />
      </Button>
    </Flex>
  );
};

export default Store;
