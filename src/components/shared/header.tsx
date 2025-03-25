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
} from "@chakra-ui/react";
import React, { useState } from "react";
import { InputGroup } from "../ui/input-group";
import { IoClose, IoSearchOutline } from "react-icons/io5";
import { MenuRoot, MenuContent, MenuItem, MenuTrigger } from "../ui/menu";
import { usePathname, useRouter } from "next/navigation";
import { IoIosArrowDown } from "react-icons/io";
import { motion } from "framer-motion";
import Container from "../home/headerWrapper";
import HeaderWrapper from "../home/headerWrapper";
import { RxHamburgerMenu } from "react-icons/rx";

const Header = () => {
  const [isBannerOpen, setIsBannerOpen] = useState(true);
  const [currency, setCurrency] = useState("NGN");
  const currencyList = ["NGN", "USD", "EUR", "GBP", "CHF", "CAD", "GHC"];

  const filteredCurrencyList = currencyList.filter((item) => item !== currency);

  return (
    <Stack
      as="header"
      spaceY={0}
      gap={0}
      position="fixed"
      top={0}
      left={0}
      width="full"
      zIndex={9999}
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
          <IconButton
            onClick={() => setIsBannerOpen(false)}
            position={"absolute"}
            top={0}
            right={0}
            bg={"secondary"}
            color={"#1E1E1E4D"}
          >
            <IoClose />
          </IconButton>
        </Flex>
      )}

      {/* MAIN HEADER */}
      <HeaderWrapper>
        <Stack
          pt={4}
          pb={{ base: 3, sm: 3, md: 2 }}
          width={"full"}
          bg={"white"}
          spaceY={{ base: 1, sm: 1, md: 4 }}
        >
          <HStack gap={4} align={"center"} justify={"space-between"}>
            <HStack gap={2} align={"center"} justify={"space-between"}>
              {/* LOGO */}
              <IconButton
                variant={"plain"}
                size={"md"}
                p={0}
                display={{ base: "flex", sm: "flex", md: "none" }}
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
                    fontSize={"12px"}
                    textTransform={"uppercase"}
                    fontWeight={400}
                    color={"#575757"}
                  >
                    {currency}
                    <Icon as={IoIosArrowDown} boxSize={4} color={"#575757"} />
                  </Button>
                </MenuTrigger>
                <MenuContent borderRadius={"lg"} mt={-2} zIndex={9999}>
                  {filteredCurrencyList.map((item, index) => (
                    <MenuItem
                      key={index}
                      value={item}
                      onClick={() => setCurrency(item)}
                      cursor={"pointer"}
                      fontSize={"12px"}
                      textTransform={"uppercase"}
                      fontWeight={400}
                      color={"#575757"}
                    >
                      {item}
                    </MenuItem>
                  ))}
                </MenuContent>
              </MenuRoot>
              <Image
                src="/cart.svg"
                alt="cart"
                width={"22px"}
                height={"22px"}
              />
              <Image
                src="/heart.svg"
                alt="heart"
                width={"22px"}
                height={"22px"}
              />
              <Image
                src="/user.svg"
                alt="user"
                width={"22px"}
                height={"22px"}
              />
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
                  { path: "#", label: "Track order" },
                  { path: "#", label: "How to order" },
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
                height={"30px"}
                borderRadius={"20px"}
                focusRingColor={"primary"}
                borderColor={"#5757574D"}
                _placeholder={{
                  color: "#9A9A9A",
                  fontSize: "12px",
                }}
              />
            </InputGroup>
          </Flex>
        </Stack>
      </HeaderWrapper>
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

  const isActive = links.some((link) => link.path === pathname);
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
          fontSize={"12px"}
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
          fontSize={"12px"}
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
