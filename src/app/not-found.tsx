import { Link, Stack, Text } from "@chakra-ui/react";

export default function NotFound() {
  return (
    <Stack bg={"#fff"} mt={"160px"} py={8} align={"center"} justify={"center"}>
      <Text
        as="h1"
        fontFamily={"var(--font-dm-serif-display)"}
        fontSize={{ base: "150px", sm: "250px", md: "300px" }}
        color={"primary"}
        lineHeight={{ base: "150px", sm: "200px", md: "250px" }}
      >
        404
      </Text>
      <Text as={"h2"} fontSize={"20px"}>
        Page Not Found
      </Text>
      <Link
        py={2}
        px={6}
        bg={"primary"}
        color={"#f1f1f1"}
        fontWeight={600}
        fontSize={"18px"}
        borderRadius={"2xl"}
        href="/"
        style={{
          textDecoration: "none",
          border: "none",
        }}
        focusRing={"none"}
      >
        Return Home
      </Link>
    </Stack>
  );
}
