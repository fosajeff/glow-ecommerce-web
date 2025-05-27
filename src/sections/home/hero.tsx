"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Box, Flex, HStack, IconButton } from "@chakra-ui/react";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";

// const images = ["/hero1.webp", "/hero2.webp", "/hero3.webp", "/hero4.webp"];
const images = [
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/hero1.webp`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/hero2.webp`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/hero3.webp`,
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/hero4.webp`,
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Start or restart the auto-rotation timer
  const startTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
  };

  // Initialize timer on mount
  useEffect(() => {
    startTimer();
    const timer = setTimeout(() => setIsInitialLoad(false), 100);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      clearTimeout(timer);
    };
  }, []);

  // Navigation functions
  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    startTimer();
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
    startTimer();
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
    startTimer();
  };

  return (
    <Box
      position="relative"
      width="100%"
      height={{ base: "350px", sm: "400px", md: "450px", lg: "600px" }}
      overflow="hidden"
      mt={"120px"}
    >
      {/* Initial static image (shown before animation starts) */}
      {isInitialLoad && (
        <Box
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          backgroundImage={`url(${images[0]})`}
          backgroundSize="cover"
          backgroundPosition="center"
        />
      )}

      {/* Animated slideshow */}
      <AnimatePresence mode="sync">
        {!isInitialLoad && (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundImage: `url(${images[currentIndex]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
      </AnimatePresence>

      {/* Rest of your existing UI (indicators, buttons) */}
      <Flex
        width={"full"}
        height={{ base: "26px", sm: "26px", md: "45px" }}
        blur={"46.67px"}
        bg={"#0000006b"}
        borderTop={"2px solid #FFFFFF33"}
        borderBottom={"2px solid #FFFFFF33"}
        position="absolute"
        bottom={0}
        left="50%"
        justify={"center"}
        align={"center"}
        gap={{ base: 4, sm: 4, md: 10 }}
        transform="translateX(-50%)"
        transition={"3s all ease-in"}
      >
        <HStack align={"center"} gap={1}>
          {images.map((_, index) => (
            <Box
              key={index}
              width={
                currentIndex === index
                  ? { base: "26px", sm: "26px", md: "45px" }
                  : { base: "8px", sm: "8px", md: "14px" }
              }
              height={{ base: "8px", sm: "8px", md: "14px" }}
              borderRadius={currentIndex === index ? "20px" : "50%"}
              bg={currentIndex === index ? "#FAFAFA" : "#FFFFFF80"}
              margin={{ base: "0 1px", sm: "0 1px", md: "0 4px" }}
              cursor="pointer"
              onClick={() => goToImage(index)}
            />
          ))}
        </HStack>

        <HStack gap={3} display={{ base: "none", sm: "none", md: "flex" }}>
          <IconButton
            size={{ base: "2xs", sm: "2xs", md: "xs" }}
            border={"2px solid #979DAC"}
            borderRadius={"full"}
            bg={"white"}
            aria-label="Previous Image"
            onClick={prevImage}
          >
            <GoChevronLeft color="#0D0A0B" size={"24px"} />
          </IconButton>
          <IconButton
            size={{ base: "2xs", sm: "2xs", md: "xs" }}
            border={"2px solid #979DAC"}
            borderRadius={"full"}
            bg={"white"}
            aria-label="Next Image"
            onClick={nextImage}
          >
            <GoChevronRight color="#0D0A0B" size={"24px"} />
          </IconButton>
        </HStack>
      </Flex>
    </Box>
  );
};

export default HeroSection;
