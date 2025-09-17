"use client";

import SectionWrapper from "@/components/shared/sectionWrapper";
import { Box, Image, Stack, Text, VStack } from "@chakra-ui/react";
import Slider from "react-slick";

const flyers = [
  {
    title: "30% off",
    image:
      "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/sales-1.webp",
  },
  {
    title: "30% off",
    image:
      "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/sales-2.webp",
  },
  {
    title: "30% off",
    image:
      "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/sales-3.webp",
  },
  {
    title: "30% off",
    image:
      "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/sales-4.webp",
  },
  {
    title: "30% off",
    image:
      "https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/sales-5.webp",
  },
];

const SlideAdvert = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Show 3 slides at a time (center + sides)
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "60px", // Adjust for how much of the side images you want visible
    responsive: [
      {
        breakpoint: 1024, // Tablet and below
        settings: {
          slidesToShow: 1,
          centerMode: false,
          centerPadding: "0px",
          dots: true,
        },
      },
      {
        breakpoint: 768, // Mobile
        settings: {
          slidesToShow: 1,
          centerMode: false,
          centerPadding: "0px",
          dots: true,
          variableWidth: false,
        },
      },
    ],
  };

  return (
    <>
      <SectionWrapper>
        <Stack
          width={"full"}
          py={{ base: 8, sm: 8, md: 12 }}
          spaceY={{ base: 1 }}
          mb={10}
          overflow="hidden" // Prevent horizontal overflow
        >
          <VStack>
            <Text
              as={"h2"}
              fontWeight={"900"}
              fontSize={{ base: "55px", sm: "100px", md: "120px" }}
              lineHeight={{ base: "50px", sm: "64px", md: "68px" }}
              color={"secondary"}
              textTransform={"uppercase"}
            >
              Enjoy 30% Off
            </Text>
          </VStack>

          <Box
            w="100%"
            mx="auto"
            px={{ base: 0, md: 4 }} // No padding on mobile, some on desktop
            overflow="hidden" // Prevent overflow
            maxW="100vw" // Ensure it doesn't exceed viewport width
          >
            <Slider {...sliderSettings}>
              {flyers.map((flyer, idx) => (
                <Box
                  key={idx}
                  w="100%"
                  h="auto"
                  px={{ base: 0, md: 2 }} // No padding on mobile
                  className="discount-slide"
                  maxW="100%" // Ensure slide doesn't exceed container
                >
                  <Image
                    src={flyer.image}
                    alt={flyer.title}
                    borderRadius={{ base: "0", md: "xl" }} // No border radius on mobile
                    objectFit="cover"
                    w="100%"
                    h={{ base: "300px", md: "350px", lg: "480px" }}
                    boxShadow={{ base: "none", md: "lg" }} // No shadow on mobile
                    maxW="100%" // Prevent image overflow
                  />
                </Box>
              ))}
            </Slider>
          </Box>
        </Stack>
      </SectionWrapper>
      <style jsx global>{`
        /* Default: faded and scaled for side slides */
        .discount-slide {
          transition: transform 0.3s, opacity 0.3s;
          opacity: 0.5;
          filter: blur(1px);
          transform: scale(0.95);
        }
        /* Center slide: fully visible */
        .slick-center .discount-slide {
          opacity: 1 !important;
          filter: none !important;
          transform: scale(1.08);
          z-index: 2;
        }
        /* On tablet and mobile, remove fading and blur for all slides */
        @media (max-width: 1024px) {
          .discount-slide {
            opacity: 1 !important;
            filter: none !important;
            transform: scale(1) !important;
          }
          .slick-slide {
            padding: 0 !important;
            width: 100% !important;
          }
          .slick-list {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
          }
          .slick-track {
            margin: 0 !important;
            display: flex !important;
            align-items: center !important;
          }
          .slick-slide > div {
            width: 100% !important;
          }
        }
        /* Prevent horizontal overflow */
        .slick-slider {
          overflow: hidden;
          width: 100%;
        }
        .slick-list {
          overflow: hidden;
          width: 100%;
        }
        /* Ensure single slide on mobile */
        @media (max-width: 768px) {
          .slick-slide {
            width: 100vw !important;
            max-width: 100% !important;
          }
          .slick-track {
            width: auto !important;
          }
        }
      `}</style>
    </>
  );
};

export default SlideAdvert;
