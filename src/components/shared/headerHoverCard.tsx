"use client";

import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import {
  Avatar,
  Button,
  HStack,
  Link,
  Separator,
  Stack,
  Strong,
  Text,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import ProgressLink from "./progressLink";

const HeaderHoverCard = ({
  setIsHoverCardOpen,
}: {
  setIsHoverCardOpen: (val: boolean) => void;
}) => {
  const router = useRouter();
  const { isAuthenticated, logout, user } = useAuth();
  const { items } = useCart();
  const { wishlist } = useWishlist();
  const [mounted, setMounted] = useState(false);

  // Wait until after client-side hydration to show
  useEffect(() => {
    setMounted(true);
  }, []);

  const hoverCardLinks = [
    {
      label: "Account Details",
      value: "/account",
    },
    {
      label: "My Orders",
      value: "/orders",
    },
    {
      label: "Addresses",
      value: "/addresses",
    },
  ];

  const handleLogout = () => {
    logout(items, wishlist);
    setIsHoverCardOpen(false);
    router.push("/");
  };

  if (!mounted) {
    // Return null or a loading state on initial render to avoid hydration mismatch
    return null;
  }

  return (
    <Stack spaceY={0} width={"full"}>
      {isAuthenticated ? (
        <>
          <HStack align={"flex-start"} gap={3} width={"full"}>
            <Avatar.Root variant={"subtle"}>
              <Avatar.Fallback name="" />
              <Avatar.Image src="#" />
            </Avatar.Root>
            <Stack
              width={"full"}
              gap={0}
              spaceY={0}
              justify={"flex-start"}
              align={"flex-start"}
            >
              <Text
                color={"#575757"}
                fontSize={"14px"}
                fontWeight={400}
                whiteSpace="nowrap"
              >
                Welcome back, <Strong>{user?.firstName}</Strong>
              </Text>

              <Button
                variant={"plain"}
                fontSize={"14px"}
                fontWeight={400}
                height={"fit-content"}
                color={"red"}
                p={0}
                m={0}
                textDecoration={"underline"}
                onClick={handleLogout}
              >
                Log out
              </Button>
            </Stack>
          </HStack>
          <Separator />
          {hoverCardLinks?.map((item) => (
            <ProgressLink key={item.value} href={item.value}>
              <Text
                style={{
                  textDecoration: "none",
                  border: "none",
                }}
                focusRing={"none"}
                _hover={{
                  color: "primary",
                  textDecoration: "underline",
                }}
                fontWeight={400}
                color={"#575757"}
              >
                {item.label}
              </Text>
            </ProgressLink>
          ))}
        </>
      ) : (
        <ProgressLink href={"/signin"}>
          <Button
            width={"full"}
            borderRadius={"20px"}
            color={"white"}
            bg={"primary"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            py={2.5}
            border={"1px solid #1E1E1E4D"}
          >
            Sign in
          </Button>
        </ProgressLink>
      )}
    </Stack>
  );
};

export default HeaderHoverCard;
