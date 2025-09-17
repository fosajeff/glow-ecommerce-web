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
  // Desktop slider settings
  const desktopSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "60px",
  };

  // Mobile slider settings
  const mobileSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: "0px",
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

          {/* Desktop Slider - Hidden on mobile */}
          <Box 
            w="100%" 
            mx="auto" 
            px={{ base: 0, md: 4 }}
            display={{ base: "none", lg: "block" }} // Hidden on mobile, visible on desktop
          >
            <Slider {...desktopSliderSettings}>
              {flyers.map((flyer, idx) => (
                <Box
                  key={idx}
                  w="100%"
                  h="auto"
                  px={2}
                  className="discount-slide-desktop"
                >
                  <Image
                    src={flyer.image}
                    alt={flyer.title}
                    borderRadius="xl"
                    objectFit="contain"
                    w="100%"
                    h={{ md: "350px", lg: "480px" }}
                    boxShadow="lg"
                  />
                </Box>
              ))}
            </Slider>
          </Box>

          {/* Mobile Slider - Hidden on desktop */}
          <Box 
            w="100%" 
            mx="auto"
            display={{ base: "block", lg: "none" }} // Visible on mobile, hidden on desktop
          >
            <Slider {...mobileSliderSettings}>
              {flyers.map((flyer, idx) => (
                <Box
                  key={idx}
                  w="100%"
                  h="auto"
                  className="discount-slide-mobile"
                >
                  <Image
                    src={flyer.image}
                    alt={flyer.title}
                    borderRadius="lg"
                    objectFit="contain"
                    w="100%"
                    h="250px"
                    boxShadow="lg"
                  />
                </Box>
              ))}
            </Slider>
          </Box>
        </Stack>
      </SectionWrapper>
      <style jsx global>{`
        /* Desktop slider: faded and scaled for side slides */
        .discount-slide-desktop {
          transition: transform 0.3s, opacity 0.3s;
          opacity: 0.5;
          filter: blur(1px);
          transform: scale(0.95);
        }
        /* Desktop center slide: fully visible */
        .slick-center .discount-slide-desktop {
          opacity: 1 !important;
          filter: none !important;
          transform: scale(1.08);
          z-index: 2;
        }
        /* Mobile slider: all slides fully visible */
        .discount-slide-mobile {
          transition: transform 0.3s, opacity 0.3s;
          opacity: 1;
          filter: none;
          transform: scale(1);
        }
      `}</style>
    </>
  );
};

export default SlideAdvert;
