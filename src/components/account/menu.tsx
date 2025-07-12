import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { Stack, Button, Text } from "@chakra-ui/react";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import Link from "next/link";
import ProgressLink from "../shared/progressLink";

type Props = {};

const AccountMenu = (props: Props) => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const { items } = useCart();
  const { wishlist } = useWishlist();

  const mobileMenuLinks = [
    { value: "/account", title: "My Account" },
    { value: "/addresses", title: "Addresses" },
    { value: "/wishlist", title: "Wishlist" },
    {
      title: "My Orders",
      value: "/orders",
    },
  ];

  const handleLogout = () => {
    logout(items, wishlist);
    router.push("/");
  };

  return (
    <Stack
      borderRadius={"3xl"}
      border={"0.5px solid #1E1E1E4D"}
      px={4}
      py={{ base: 4, sm: 12 }}
      minWidth={{ base: "full", sm: "full", md: "300px" }}
      spaceY={0}
      gap={0}
    >
      {isAuthenticated && (
        <Text
          fontSize={{ base: "20px", sm: "24px" }}
          color={"#3E3E3E"}
          fontFamily={"var(--font-dm-serif-display)"}
          mb={5}
        >
          @{user?.firstName}
        </Text>
      )}
      {mobileMenuLinks.map((mobileMenu, index) => {
        const isActiveItem = mobileMenu.value === pathname;

        return (
          <ProgressLink key={index} href={mobileMenu.value}>
            <Text
              style={{
                textDecoration: "none",
                // border: "none",
              }}
              focusRing={"none"}
              display={"flex"}
              alignItems={"center"}
              width="100%"
              height={"30px"}
              px={2}
              justifyContent={"flex-start"}
              fontSize={"14px"}
              fontWeight={500}
              borderRadius={"none"}
              color={"#575757"}
              borderLeft={isActiveItem ? "2px solid #3A6E3D" : "none"}
              bg={isActiveItem ? "secondary" : "none"}
              _hover={{ bgColor: "gray.100" }}
            >
              {mobileMenu.title}
            </Text>
          </ProgressLink>
        );
      })}

      <Button
        width={"fit-content"}
        p={2}
        variant={"plain"}
        fontSize={"14px"}
        color={"#EE3B3B"}
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Stack>
  );
};

export default AccountMenu;
