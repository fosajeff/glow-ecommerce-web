"use client";

import { Flex, HStack, Box, IconButton, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import React, { useState } from "react";
import { IoClose } from "react-icons/io5";

const Banner = () => {
  const [isBannerOpen, setIsBannerOpen] = useState(true);

  return (
    <div>
      {/* DISCOUNT NOTICE */}
      {isBannerOpen && (
        <Flex
          height={"40px"}
          align={"center"}
          justify={"center"}
          overflow="hidden"
          bg={"secondary"}
        >
          <motion.div
            animate={{
              x: ["-200%", "250%"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ whiteSpace: "nowrap" }}
          >
            <HStack gap={2} align={"center"}>
              <Box
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"primary"}
              ></Box>
              <Text
                fontSize={"12px"}
                fontWeight={500}
                color={"primary"}
                textTransform={"uppercase"}
              >
                Welcome! Shop our wholesale deals and get amazing discounts
              </Text>
              <Box
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"primary"}
              ></Box>
            </HStack>
          </motion.div>
          <IconButton
            onClick={() => setIsBannerOpen(false)}
            position={"absolute"}
            top={0}
            right={0}
            bg={"secondary"}
            color={"#1E1E1E4D"}
            border="none"
            focusRing={"none"}
          >
            <IoClose />
          </IconButton>
        </Flex>
      )}
    </div>
  );
};

export default Banner;
