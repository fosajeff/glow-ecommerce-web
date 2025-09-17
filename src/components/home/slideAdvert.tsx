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
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false,
          centerPadding: "0px",
          dots: true,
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
            px={{ base: 0, md: 4 }}
          >
            <Slider {...sliderSettings}>
              {flyers.map((flyer, idx) => (
                <Box
                  key={idx}
                  w="100%"
                  h="auto"
                  px={{ base: 0, md: 2 }}
                  className="discount-slide"
                >
                  <Image
                    src={flyer.image}
                    alt={flyer.title}
                    borderRadius={{ base: "lg", md: "xl" }}
                    objectFit="contain"
                    w="100%"
                    h={{ base: "250px", md: "350px", lg: "480px" }}
                    boxShadow="lg"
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
        /* On mobile, remove fading and blur for all slides */
        @media (max-width: 768px) {
          .discount-slide {
            opacity: 1 !important;
            filter: none !important;
            transform: scale(1) !important;
          }
        }
      `}</style>
    </>
  );
};

export default SlideAdvert;
