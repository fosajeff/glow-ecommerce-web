"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  Flex,
  HStack,
  IconButton,
  useBreakpointValue,
} from "@chakra-ui/react";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import Image from "next/image";
import ProgressLink from "@/components/shared/progressLink";

const desktopHeroImages = [
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+1.webp",
    alt: "Glow Naturally with Jenny's Glow Botanics",
    title: "Glow Naturally with Jenny's Glow Botanics",
    description: "Discover our best-selling skincare products",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+2.webp",
    alt: "Natural body care products",
    title: "Organic Body Care",
    description: "Soft Skin, Sweet Moments - Naturally",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+3.webp",
    alt: "Hot Choco Set",
    title: "Organic Body Care",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+4.webp",
    alt: "Get the Glow Your Skin Deserve",
    title: "Get the Glow Your Skin Deserve",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+5.webp",
    alt: "New Arrivals",
    title: "New Arrivals",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide-9.webp",
    alt: "New Arrivals",
    title: "New Arrivals",
    description: "Curated bundles for every skin type",
  },
];

const mobileHeroImages = [
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+1-mobile.webp",
    alt: "Glow Naturally with Jenny's Glow Botanics",
    title: "Glow Naturally with Jenny's Glow Botanics",
    description: "Discover our best-selling skincare products",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+2-mobile.webp",
    alt: "Natural body care products",
    title: "Organic Body Care",
    description: "Soft Skin, Sweet Moments - Naturally",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+3-mobile.webp",
    alt: "Hot Choco Set",
    title: "Organic Body Care",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+4-mobile.webp",
    alt: "Get the Glow Your Skin Deserve",
    title: "Get the Glow Your Skin Deserve",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide+5-mobile.webp",
    alt: "New Arrivals",
    title: "New Arrivals",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide-9.webp",
    alt: "New Arrivals",
    title: "New Arrivals",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide-7-mobile.webp",
    alt: "Now available on android and ios",
    title: "Now available on android and ios",
    description: "Curated bundles for every skin type",
  },
  {
    src: "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/hero-section/slide-8-mobile.webp",
    alt: "Now available on android and ios",
    title: "Now available on android and ios",
    description: "Curated bundles for every skin type",
  },
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isMobile = useBreakpointValue({ base: true, md: false });
  const heroImages = isMobile ? mobileHeroImages : desktopHeroImages;

  // Start or restart the auto-rotation timer
  const startTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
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
    setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    startTimer();
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? heroImages.length - 1 : prevIndex - 1,
    );
    startTimer();
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
    startTimer();
  };

  return (
    <Box
      as={"section"}
      aria-label="Products carousel"
      id="hero-section"
      position="relative"
      width="100%"
      height={{
        base: "450px",
        sm: "650px",
        md: "550",
        lg: "550px",
        "2xl": "700px",
      }}
      overflow="hidden"
      // mt={"120px"}
    >
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: heroImages.map((image, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "ImageObject",
              contentUrl: image.src,
              name: image.title,
              description: image.description,
            },
          })),
        })}
      </script>

      {isInitialLoad && (
        <Image
          src={heroImages[0].src}
          alt={heroImages[0].alt}
          fill
          style={{ objectFit: "cover", position: "absolute" }}
          priority
          fetchPriority="high"
          quality={85}
        />
      )}

      <ProgressLink href={"/shop"}>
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
              }}
            >
              <Image
                src={heroImages[currentIndex].src}
                alt={heroImages[currentIndex].alt}
                fill
                style={{ objectFit: "cover" }}
                priority={currentIndex === 0}
                quality={85}
                // title={heroImages[currentIndex].title}
                aria-label={heroImages[currentIndex].description}
              />

              {/* Hidden heading for screen readers */}
              <h2 className="sr-only">
                {heroImages[currentIndex].title} -{" "}
                {heroImages[currentIndex].description}
              </h2>
            </motion.div>
          )}
        </AnimatePresence>
      </ProgressLink>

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
        aria-controls="hero-carousel"
      >
        <HStack
          as="ul"
          role="tablist"
          aria-label="Slide indicators"
          align="center"
          gap={1}
        >
          {heroImages.map((_, index) => (
            <Box
              as="li"
              key={index}
              role="presentation"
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
              aria-label={`Slide ${index + 1}`}
              aria-selected={currentIndex === index}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && goToImage(index)}
            />
          ))}
        </HStack>

        <HStack
          gap={3}
          display={{ base: "none", sm: "none", md: "flex" }}
          aria-label="Carousel navigation"
        >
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
