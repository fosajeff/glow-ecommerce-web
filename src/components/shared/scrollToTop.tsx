"use client";

import { IconButton } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { MdOutlineArrowUpward } from "react-icons/md";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button when user scrolls down 10px
      setIsVisible(window.scrollY > 10);
    };

    // Add debounce to improve performance
    const debouncedHandleScroll = debounce(handleScroll, 100);

    window.addEventListener("scroll", debouncedHandleScroll);
    return () => {
      window.removeEventListener("scroll", debouncedHandleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <IconButton
      aria-label="Scroll to top"
      position="fixed"
      bottom={{ base: "20px", md: "40px" }}
      right={{ base: "20px", md: "40px" }}
      size="lg"
      borderRadius="full"
      bg="primary"
      color={"white"}
      boxShadow="lg"
      opacity={isVisible ? 1 : 0}
      transform={isVisible ? "scale(1)" : "scale(0.5)"}
      transition="all 0.3s ease-in-out"
      zIndex={998}
      onClick={scrollToTop}
      _hover={{
        transform: "scale(1.1)",
        boxShadow: "xl",
      }}
    >
      <MdOutlineArrowUpward />
    </IconButton>
  );
};

// Simple debounce function
function debounce(func: (...args: any[]) => void, wait: number) {
  let timeout: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export default ScrollToTop;
