"use client";

import { Button, Stack } from "@chakra-ui/react";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <Stack height={"100vh"} align={"center"} justify={"center"}>
      <h2>Something went wrong!</h2>
      <Button
        borderRadius={"3xl"}
        bgColor={"primary"}
        onClick={() => window.location.reload()}
      >
        Try again
      </Button>
    </Stack>
  );
}
