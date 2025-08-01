"use client";

import { Image, Link } from "@chakra-ui/react";

const WhatsAppButton = () => {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const message = encodeURIComponent(
    "Hello 👋, I need help with something on your website."
  );

  return (
    <Link
      as="a"
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      position="fixed"
      bottom="20px"
      right="20px"
      zIndex={9999}
      _hover={{ transform: "scale(1.1)" }}
      transition="transform 0.3s ease-in-out"
      border={"none"}
      focusRing={"none"}
    >
      <Image
        // src="https://img.icons8.com/color/48/whatsapp--v1.png"
        src="https://img.icons8.com/?size=100&id=A1JUR9NRH7sC&format=png&color=000000"
        alt="Chat on WhatsApp"
        boxSize="50px"
      />
    </Link>
  );
};

export default WhatsAppButton;
