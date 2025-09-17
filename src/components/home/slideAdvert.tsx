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
    slidesToShow: 3, // Default: show 3 slides (desktop-first)
    slidesToScroll: 1,
    centerMode: true, // Default: center mode (desktop-first)
    centerPadding: "60px",
    responsive: [
      {
        breakpoint: 1024, // When screen is smaller than 1024px (tablet and mobile)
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

          <Box w="100%" mx="auto" px={{ base: 0, md: 4 }}>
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
        /* Default: faded and scaled for side slides (desktop) */
        .discount-slide {
          transition: transform 0.3s, opacity 0.3s;
          opacity: 0.5;
          filter: blur(1px);
          transform: scale(0.95);
        }
        /* Center slide: fully visible (desktop) */
        .slick-center .discount-slide {
          opacity: 1 !important;
          filter: none !important;
          transform: scale(1.08);
          z-index: 2;
        }
        /* Mobile and tablet: normal slides */
        @media (max-width: 1024px) {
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
