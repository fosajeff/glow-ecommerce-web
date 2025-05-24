import { Skeleton, Box, Stack, HStack } from "@chakra-ui/react";

export const CartItemSkeleton = () => (
  <Box border={"1px solid #1E1E1E4D"} p={3} borderRadius={"2xl"} width={"full"}>
    <HStack gap={4}>
      <Skeleton height="80px" borderRadius={"2xl"} width={"100px"} />
      <Stack gap={8}>
        <Skeleton height={"20px"} borderRadius={"md"} width={"160px"} />
        <Skeleton height={"10px"} borderRadius={"md"} width={"90px"} />
      </Stack>
      <Stack gap={8} align={"flex-end"} ml={"auto"}>
        <Skeleton height={"20px"} borderRadius={"md"} width={"25px"} />
        <Skeleton height={"20px"} borderRadius={"md"} width={"100px"} />
      </Stack>
    </HStack>
  </Box>
);

export const SummarySkeleton = () => (
  <Stack
    border={"1px solid #1E1E1E4D"}
    borderRadius={"3xl"}
    gap={4}
    p={5}
    minWidth={{ base: "full", lg: "444px" }}
  >
    <Stack gap={4}>
      <Skeleton height="18px" width="80px" />
      <HStack justify="space-between">
        <Skeleton height="16px" width="60px" />
        <Skeleton height="18px" width="70px" />
      </HStack>
      <Skeleton height="16px" width="140px" />
    </Stack>

    <Stack gap={2} width={"full"}>
      <Box mt={6} width="full" height="1px" bg="#1E1E1E4D" />
      <HStack justify="space-between" gap={2}>
        <Skeleton height="40px" borderRadius="20px" width="90%" />
        <Skeleton height="40px" borderRadius="20px" width="10%" />
      </HStack>
      <Skeleton height="44px" borderRadius="20px" width="full" />
    </Stack>
  </Stack>
);
