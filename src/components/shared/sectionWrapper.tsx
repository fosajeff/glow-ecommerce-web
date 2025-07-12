import { Flex, Image } from "@chakra-ui/react";
import React from "react";

const SectionWrapper = ({
  children,
  bg,
  showIcons,
}: {
  children: React.ReactNode;
  bg?: string;
  showIcons?: boolean;
}) => {
  return (
    <Flex
      bg={bg ? bg : "transparent"}
      width={"full"}
      justify={"center"}
      position={"relative"}
      px={{ base: 3, sm: 4, md: 4, lg: 0 }}
    >
      {showIcons && (
        <Image
          src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/leftLeaf.webp"
          position={"absolute"}
          top={"40%"}
          left={0}
          zIndex={1}
        />
      )}
      <Flex
        bg={bg ? bg : "transparent"}
        width={{
          base: "100%",
          sm: "100%",
          md: "100%",
          lg: "85%",
          "2xl": "75%",
        }}
        zIndex={2}
      >
        {children}
      </Flex>
      {showIcons && (
        <Image
          src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/rightLeaf.webp"
          position={"absolute"}
          top={"40%"}
          right={0}
          zIndex={1}
        />
      )}
    </Flex>
  );
};

export default SectionWrapper;
