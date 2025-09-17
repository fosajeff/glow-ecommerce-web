"use client";

import {
  useBreakpointValue,
  Stack,
  Flex,
  HStack,
  Box,
  Text,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

export default function SalesAnnouncementCard() {
  const isMobile = useBreakpointValue({ base: true, md: false });
  return (
    <>
      <Stack
        as="header"
        spaceY={0}
        gap={0}
        // position="fixed"
        top={0}
        left={0}
        width="full"
        zIndex={999}
        // mb={"500px"}
      >
        <Flex
          as="section"
          aria-label="Special offer"
          height={"40px"}
          align={"center"}
          justify={"center"}
          overflow="hidden"
          bg={"primary"}
        >
          <motion.div
            aria-hidden="true"
            animate={{
              x: [isMobile ? "120%" : "200%", isMobile ? "-180%" : "-250%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ whiteSpace: "nowrap" }}
          >
            <HStack gap={2} align={"center"}>
              <Box
                role="presentation"
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"white"}
              ></Box>
              <Text
                fontSize={"16px"}
                fontWeight={700}
                color={"white"}
                textTransform={"uppercase"}
              >
                Enjoy 30% discount online sale 29th September
              </Text>
              <Box
                role="presentation"
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"white"}
              ></Box>
            </HStack>
          </motion.div>
        </Flex>
      </Stack>
      );
    </>
  );
}
