"use client";

import {
  Box,
  Flex,
  HStack,
  Image,
  Input,
  Stack,
  Text,
  Button,
  Link,
  Icon,
  IconButton,
  Drawer,
  Portal,
  CloseButton,
  Collapsible,
  HoverCard,
  Avatar,
  Separator,
  Strong,
} from "@chakra-ui/react";
import React, { ReactNode, useEffect, useState } from "react";
import { InputGroup } from "../ui/input-group";
import { IoClose, IoSearchOutline } from "react-icons/io5";
import { MenuRoot, MenuContent, MenuItem, MenuTrigger } from "../ui/menu";
import { usePathname, useRouter } from "next/navigation";
import { IoIosArrowDown } from "react-icons/io";
import { motion } from "framer-motion";
import HeaderWrapper from "../home/headerWrapper";
import { RxHamburgerMenu } from "react-icons/rx";
import { useAuth } from "@/features/auth/useAuth";

const Header = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isBannerOpen, setIsBannerOpen] = useState(true);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [isHoverCardOpen, setIsHoverCardOpen] = useState(false);
  const [currency, setCurrency] = useState("NGN");
  const currencyList = ["NGN", "USD", "EUR", "GBP", "CHF", "CAD", "GHC"];

  const { isAuthenticated } = useAuth();

  const filteredCurrencyList = currencyList.filter((item) => item !== currency);

  useEffect(() => {
    // Function to check screen width and close menu
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setOpenMobileMenu(false);
      }
    };

    // Add event listener on mount
    window.addEventListener("resize", handleResize);

    // Cleanup on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mobileMenuLinks = [
    { value: "/", title: "Home" },
    { value: "/shop", title: "Shop" },
    {
      title: "Orders",
      submenu: true,
      submenuItems: [
        { value: "/track-order", title: "Track Order" },
        { value: "/how-to-order", title: "How to Order" },
      ],
    },
    { value: "/contact-us", title: "Contact Us" },
    {
      title: "About Us",
      submenu: true,
      submenuItems: [
        { value: "/company", title: "Company" },
        { value: "/ceo", title: "CEO" },
      ],
    },
    { value: "/disclaimer", title: "Disclaimer" },
  ];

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

  return (
    <Stack
      as="header"
      spaceY={0}
      gap={0}
      position="fixed"
      top={0}
      left={0}
      width="full"
      zIndex={999}
      mb={"500px"}
    >
      {/* DISCOUNT NOTICE */}
      {isBannerOpen && (
        <Flex
          height={"40px"}
          align={"center"}
          justify={"center"}
          overflow="hidden"
          bg={"secondary"}
        >
          <motion.div
            animate={{
              x: ["-200%", "250%"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ whiteSpace: "nowrap" }}
          >
            <HStack gap={2} align={"center"}>
              <Box
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"primary"}
              ></Box>
              <Text
                fontSize={"12px"}
                fontWeight={500}
                color={"primary"}
                textTransform={"uppercase"}
              >
                Welcome! Shop our wholesale deals and get amazing discounts
              </Text>
              <Box
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"primary"}
              ></Box>
            </HStack>
          </motion.div>
          {/* <IconButton
            onClick={() => setIsBannerOpen(false)}
            position={"absolute"}
            top={0}
            right={0}
            bg={"secondary"}
            color={"#1E1E1E4D"}
            border="none"
            focusRing={"none"}
          >
            <IoClose />
          </IconButton> */}
        </Flex>
      )}
      {/* MAIN HEADER */}
      <HeaderWrapper>
        <Stack
          pt={4}
          pb={{ base: 2, sm: 3, md: 3.5 }}
          width={"full"}
          bg={"white"}
          spaceY={{ base: 1, sm: 1, md: 5 }}
          borderBottom={{
            base: "1.5px solid transparent",
            sm: "1.5px solid transparent",
            md: "1.5px solid #E8F2E5",
          }}
        >
          <HStack gap={4} align={"center"} justify={"space-between"}>
            <HStack gap={2} align={"center"} justify={"space-between"}>
              {/* LOGO */}
              <IconButton
                variant={"plain"}
                size={"md"}
                p={0}
                display={{ base: "flex", sm: "flex", md: "none" }}
                onClick={() => setOpenMobileMenu(true)}
              >
                <RxHamburgerMenu />
              </IconButton>
              <Image
                src="/logo.svg"
                alt="Logo"
                width={{ base: "123px", sm: "123px", md: "190px" }}
                height={{ base: "21px", sm: "21px", md: "35px" }}
              />
            </HStack>

            {/* ICONS */}
            <HStack gap={{ base: 4, sm: 4, md: 4, lg: 8 }}>
              <MenuRoot>
                <MenuTrigger asChild>
                  <Button
                    display={{ base: "none", sm: "none", md: "flex" }}
                    focusRing={"none"}
                    variant="plain"
                    size="sm"
                    gap={1}
                    px={0}
                    fontSize={{
                      base: "12px",
                      sm: "12px",
                      md: "12px",
                      lg: "14px",
                      "2xl": "16px",
                    }}
                    textTransform={"uppercase"}
                    fontWeight={400}
                    color={"#575757"}
                  >
                    {currency}
                    <Icon
                      as={IoIosArrowDown}
                      boxSize={{ base: 4, sm: 4, md: 6 }}
                      color={"#666"}
                    />
                  </Button>
                </MenuTrigger>
                <MenuContent borderRadius={"lg"} mt={-2} zIndex={9999}>
                  {filteredCurrencyList.map((item, index) => (
                    <MenuItem
                      key={index}
                      value={item}
                      onClick={() => setCurrency(item)}
                      cursor={"pointer"}
                      fontSize={{
                        base: "12px",
                        sm: "12px",
                        md: "12px",
                        lg: "14px",
                        "2xl": "16px",
                      }}
                      textTransform={"uppercase"}
                      fontWeight={400}
                      color={"#575757"}
                    >
                      {item}
                    </MenuItem>
                  ))}
                </MenuContent>
              </MenuRoot>

              <CustomLink href="/cart">
                <Image
                  src="/cart.svg"
                  alt="cart"
                  width={"22px"}
                  height={"22px"}
                />
              </CustomLink>

              <CustomLink href="/wishlist">
                <Image
                  src="/heart.svg"
                  alt="heart"
                  width={"22px"}
                  height={"22px"}
                />
              </CustomLink>

              <HoverCard.Root
                size="sm"
                open={isHoverCardOpen}
                onOpenChange={(e) => setIsHoverCardOpen(e.open)}
              >
                <HoverCard.Trigger asChild>
                  <Image
                    src="/user.svg"
                    alt="user"
                    width={"22px"}
                    height={"22px"}
                    onClick={() => setIsHoverCardOpen(true)}
                  />
                </HoverCard.Trigger>
                <Portal>
                  <HoverCard.Positioner>
                    <HoverCard.Content minWidth="300px" boxShadow={"lg"}>
                      {isAuthenticated ? (
                        <Stack spaceY={0} width={"full"}>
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
                                Welcome back, <Strong>Bimbobae23</Strong>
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
                              >
                                Log out
                              </Button>
                            </Stack>
                          </HStack>
                          <Separator />
                          {hoverCardLinks?.map((item) => (
                            <Link
                              key={item.value}
                              href={item.value}
                              style={{
                                textDecoration: "none",
                                border: "none",
                              }}
                              focusRing={"none"}
                              fontWeight={400}
                              color={"#575757"}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </Stack>
                      ) : (
                        <Button
                          onClick={() => router.push("/signin")}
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
                      )}
                    </HoverCard.Content>
                  </HoverCard.Positioner>
                </Portal>
              </HoverCard.Root>
            </HStack>
          </HStack>
          <Box
            width={"full"}
            height={"0.5px"}
            bg={"#1E1E1E4D"}
            display={{ base: "flex", sm: "flex", md: "none" }}
          />
          <Flex align={"flex-start"} justify={"space-between"}>
            {/* NAV LISTS */}
            <HStack
              display={{ base: "none", sm: "none", md: "flex" }}
              align={"center"}
              gap={{ base: 4, sm: 4, md: 4, lg: 8 }}
            >
              <NavLink title="Home" href="/" />
              <NavLink title="Shop" href="/shop" />

              <NavLinkMenu
                title="Orders"
                links={[
                  { path: "track-order", label: "Track order" },
                  { path: "verify-booking", label: "Verify Booking" },
                ]}
              />
              <NavLink title="Contact us" href="/contact-us" />

              <NavLinkMenu
                title="About us"
                links={[
                  { path: "#", label: "Company" },
                  { path: "#", label: "CEO" },
                ]}
              />
              <NavLink title="Blog" href="/blog" />
              <NavLink title="Disclaimer" href="/disclaimer" />
            </HStack>

            {/* SEARCH */}
            <InputGroup
              endElement={<IoSearchOutline size={20} />}
              zIndex={999}
              width={{ base: "full", sm: "full", md: "fit-content" }}
            >
              <Input
                type="search"
                placeholder="Search products"
                width={{ base: "full", sm: "full", md: "250px", lg: "250px" }}
                height={{ base: "40px", sm: "40px", md: "35px" }}
                borderRadius={"20px"}
                focusRingColor={"primary"}
                borderColor={"#5757574D"}
                _placeholder={{
                  color: "#9A9A9A",
                  fontSize: "14px",
                }}
              />
            </InputGroup>
          </Flex>
        </Stack>
      </HeaderWrapper>

      {/* MOBILE MENU */}
      <Drawer.Root
        open={openMobileMenu}
        onOpenChange={(e) => setOpenMobileMenu(e.open)}
        placement={"start"}
        size={"xs"}
      >
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content zIndex={9999}>
              <HStack
                p={4}
                mt={6}
                mb={3}
                align={"center"}
                justify={"space-between"}
              >
                <Image src="logo.svg" width={"163px"} height={"28px"} />
                <Drawer.CloseTrigger asChild width={"fit-content"}>
                  <CloseButton
                    p={0}
                    width={"fit-content"}
                    height={"fit-content"}
                    // size="2xl"
                    color={"#666"}
                    focusRing={"none"}
                    border={"none"}
                  />
                </Drawer.CloseTrigger>
              </HStack>
              <Drawer.Body px={2}>
                <Stack
                  borderRadius={"3xl"}
                  border={"0.5px solid #1E1E1E4D"}
                  px={4}
                  py={6}
                >
                  {mobileMenuLinks.map((mobileMenu, index) => {
                    const isActiveItem =
                      mobileMenu.value === pathname ||
                      (mobileMenu.submenu &&
                        mobileMenu.submenuItems.some(
                          (subItem) => subItem.value === pathname
                        ));

                    return (
                      <Box key={index}>
                        {mobileMenu.submenu ? (
                          <Collapsible.Root>
                            <Collapsible.Trigger asChild>
                              <Button
                                variant="plain"
                                width="100%"
                                height={"30px"}
                                px={2}
                                justifyContent="space-between"
                                fontSize={"16px"}
                                textTransform={"uppercase"}
                                fontWeight={500}
                                color={"#575757"}
                                borderLeft={
                                  isActiveItem ? "2px solid #3A6E3D" : "none"
                                }
                              >
                                {mobileMenu.title}
                                <Icon
                                  as={IoIosArrowDown}
                                  boxSize={6}
                                  color={"#575757"}
                                />
                              </Button>
                            </Collapsible.Trigger>
                            <Collapsible.Content>
                              {mobileMenu.submenuItems.map((item, subIndex) => {
                                const isActiveSubItem = item.value === pathname;
                                return (
                                  <Box key={subIndex}>
                                    <Link
                                      href={item.value}
                                      style={{
                                        textDecoration: "none",
                                        // border: "none",
                                      }}
                                      focusRing={"none"}
                                      pl="6"
                                      height={"30px"}
                                      _hover={{ bgColor: "gray.100" }}
                                      variant="plain"
                                      textAlign={"start"}
                                      justifyContent={"flex-start"}
                                      width="100%"
                                      fontSize={"16px"}
                                      fontWeight={500}
                                      color={
                                        isActiveSubItem ? "primary" : "#575757"
                                      }
                                      borderLeft={
                                        isActiveSubItem
                                          ? "2px solid #3A6E3D"
                                          : "none"
                                      }
                                    >
                                      {item.title}
                                    </Link>
                                  </Box>
                                );
                              })}
                            </Collapsible.Content>
                          </Collapsible.Root>
                        ) : (
                          <Link
                            href={mobileMenu.value}
                            style={{
                              textDecoration: "none",
                              // border: "none",
                            }}
                            focusRing={"none"}
                            variant="plain"
                            width="100%"
                            height={"30px"}
                            px={2}
                            justifyContent={"flex-start"}
                            fontSize={"16px"}
                            textTransform={"uppercase"}
                            fontWeight={500}
                            borderRadius={"none"}
                            color={"#575757"}
                            borderLeft={
                              isActiveItem ? "2px solid #3A6E3D" : "none"
                            }
                          >
                            {mobileMenu.title}
                          </Link>
                        )}
                      </Box>
                    );
                  })}
                </Stack>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </Stack>
  );
};

export default Header;

interface NavProps {
  links: {
    label: string;
    path: string;
  }[];
  title: string;
}

const NavLinkMenu = ({ title, links }: NavProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = links.some((link) => `/${link.path}` === pathname);

  return (
    <MenuRoot>
      <MenuTrigger asChild>
        <Button
          position={"relative"}
          focusRing={"none"}
          variant="plain"
          size="sm"
          gap={1}
          px={0}
          fontSize={{
            base: "12px",
            sm: "12px",
            md: "12px",
            lg: "14px",
            "2xl": "16px",
          }}
          textTransform={"uppercase"}
          border={"none"}
          focusRingColor={"transparent"}
          fontWeight={isActive ? 500 : 400}
          color={isActive ? "primary" : "#575757"}
        >
          {title}
          <Icon
            as={IoIosArrowDown}
            boxSize={4}
            color={isActive ? "primary" : "#575757"}
          />

          {isActive && (
            <Box
              position="absolute"
              bottom="4px"
              left={0}
              width="100%"
              height="2px"
              backgroundColor="primary"
            />
          )}
        </Button>
      </MenuTrigger>
      <MenuContent borderRadius={"lg"} mt={-2}>
        {links.map((link, index) => (
          <MenuItem
            key={index}
            value={link.label}
            onClick={() => router.push(`/${link.path}`)}
            cursor={"pointer"}
            fontSize={"12px"}
            textTransform={"uppercase"}
            fontWeight={400}
            color={"#575757"}
            _hover={{ bg: "#f0f0f0" }}
          >
            {link.label}
          </MenuItem>
        ))}
      </MenuContent>
    </MenuRoot>
  );
};

const NavLink = ({ href, title }: { href: string; title: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      style={{ textDecoration: "none", border: "none" }}
      focusRing={"none"}
    >
      <Box position="relative" display="inline-block">
        <Text
          fontSize={{
            base: "12px",
            sm: "12px",
            md: "12px",
            lg: "14px",
            "2xl": "16px",
          }}
          textTransform={"uppercase"}
          fontWeight={isActive ? 500 : 400}
          color={isActive ? "primary" : "#575757"}
        >
          {title}
        </Text>
        {isActive && (
          <Box
            position="absolute"
            bottom="-4px"
            left={0}
            width="100%"
            height="2px"
            backgroundColor="primary"
          />
        )}
      </Box>
    </Link>
  );
};

const CustomLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => {
  return (
    <Link
      href={href}
      style={{
        textDecoration: "none",
        border: "none",
      }}
      focusRing={"none"}
    >
      {children}
    </Link>
  );
};
