"use client";

import {
  Badge,
  Box,
  Button,
  Center,
  CloseButton,
  Collapsible,
  Drawer,
  Flex,
  HoverCard,
  HStack,
  Icon,
  IconButton,
  Image,
  Input,
  Portal,
  Separator,
  Spinner,
  Stack,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { usePathname, useSearchParams } from "next/navigation";
import React, { ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoClose, IoSearchOutline } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import HeaderWrapper from "../home/headerWrapper";
import { InputGroup } from "../ui/input-group";
import { MenuContent, MenuItem, MenuRoot, MenuTrigger } from "../ui/menu";

import { useAuth } from "@/features/auth/useAuth";
import { useCart } from "@/features/cart/useCart";
import useActiveDiscount from "@/features/discount/useActiveDiscount";
import {
  getOnlineStockFn,
  getProductCategoriesFn,
} from "@/features/product/productApi";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { IProduct } from "@/utils/types";
import { useQuery } from "@tanstack/react-query";
import { GoTriangleDown } from "react-icons/go";
import { useDebounce } from "use-debounce";
import HeaderHoverCard from "./headerHoverCard";
import ProgressLink from "./progressLink";
import CurrencySwitcher from "../CurrencySwitcher";

const Header = () => {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery] = useDebounce(searchQuery, 500);
  const [isHoverCardOpen, setIsHoverCardOpen] = useState(false);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const [isBannerOpen, setIsBannerOpen] = useState(true);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [currency, setCurrency] = useState("NGN");
  // const currencyList = ["NGN", "USD", "EUR", "GBP", "CHF", "CAD", "GHC"];
  const { totalItems, syncLocalCartToServer, items } = useCart();
  const { syncLocalWishlist } = useWishlist();
  const { isAuthenticated, user } = useAuth();
  const activeDiscountContext = useActiveDiscount();
  const activeDiscount = activeDiscountContext?.activeDiscount;

  const hasSyncedRef = useRef(false);

  // Sync cart & wishlist data
  useEffect(() => {
    if (isAuthenticated && user && !hasSyncedRef.current) {
      hasSyncedRef.current = true;
      syncLocalCartToServer();
      syncLocalWishlist();
    }
  }, [isAuthenticated, user]);

  const { data: categoriesResponse } = useQuery({
    queryKey: ["categories"],
    queryFn: getProductCategoriesFn,
  });

  const categories = categoriesResponse?.data?.data || [];

  const getDiscountBannerText = () => {
    if (!activeDiscount || !activeDiscount.enabled) {
      return "Welcome! Shop our wholesale deals and get amazing discounts";
    }

    const discountValue =
      activeDiscount.type === "PERCENTAGE"
        ? `${activeDiscount.percentage}% OFF`
        : `₦${activeDiscount.amount?.toLocaleString()} OFF`;

    const scopeText =
      activeDiscount.scope === "ALL_PRODUCTS"
        ? "ALL PRODUCTS"
        : activeDiscount.scope === "CATEGORIES"
        ? "SELECTED CATEGORIES"
        : "SELECTED PRODUCTS";

    return `${discountValue} ${scopeText} - ${activeDiscount.name.toUpperCase()}`;
  };

  const skinCareOptions = categories
    ?.filter((cat) => cat.type === "SKINCARE")
    ?.map((cat) => {
      return {
        path: `product-categories/SKINCARE?category=${encodeURIComponent(
          cat.name
        )}`,
        label: cat.name,
      };
    });
  // console.log("dfgjhklk", categories); // categories

  const bathAndBodyOptions = categories
    ?.filter((cat) => cat.type === "BATH & BODY")
    ?.map((cat) => {
      return {
        path: `product-categories/BATH & BODY?category=${encodeURIComponent(
          cat.name
        )}`,
        label: cat.name,
      };
    });

  // const filteredCurrencyList = currencyList.filter((item) => item !== currency);

  const {
    data: searchResults,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["search", debouncedQuery],
    queryFn: async () => {
      return getOnlineStockFn({
        page: 1,
        limit: 5,
        name: encodeURIComponent(debouncedQuery),
      });
    },
    enabled: !!debouncedQuery.trim(),
    staleTime: 5 * 60 * 1000,
  });

  const clearSearch = () => {
    setSearchQuery("");
  };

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
    { path: "/", label: "Home" },
    { path: "/shop", label: "Shop" },
    {
      label: "Skin care",
      submenu: true,
      submenuItems: skinCareOptions,
    },
    {
      label: "Bath & body",
      submenu: true,
      submenuItems: bathAndBodyOptions,
    },
    {
      label: "Track Order",
      submenu: true,
      submenuItems: [
        { path: "/track-order", label: "Track Order" },
        { path: "/verify-booking", label: "Manage My Booking" },
      ],
    },
    {
      label: "About Us",
      path: "/company",
    },
    { path: "/contact-us", label: "Contact Us" },
    {
      label: "Currency",
      component: "CurrencySwitcher",
    },
  ];

  return (
    <Stack
      as="header"
      spaceY={0}
      gap={0}
      // position="fixed"
      top={0}
      left={0}
      width="full"
      zIndex={999}
      // mb={"500px"}
    >
      {/* DISCOUNT NOTICE */}
      {isBannerOpen && activeDiscount && activeDiscount.enabled && (
        <Flex
          as="section"
          aria-label="Special offer"
          height={"40px"}
          align={"center"}
          justify={"center"}
          overflow="hidden"
          bg={"primary"}
        >
          <motion.div
            aria-hidden="true"
            animate={{
              x: [isMobile ? "120%" : "200%", isMobile ? "-180%" : "-250%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ whiteSpace: "nowrap" }}
          >
            <HStack gap={2} align={"center"}>
              <Box
                role="presentation"
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"white"}
              ></Box>
              <Text
                fontSize={"12px"}
                fontWeight={500}
                color={"white"}
                textTransform={"uppercase"}
              >
                {getDiscountBannerText()}
              </Text>
              <Box
                role="presentation"
                height={"10px"}
                width={"10px"}
                borderRadius={"100%"}
                bg={"white"}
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
          as="div"
          role="navigation"
          aria-label="Main navigation"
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
          {/* Desktop */}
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
              <ProgressLink href="/" aria-label="Jenny's Glow Homepage">
                <Box border={"none"} focusRing={"none"} textDecoration={"none"}>
                  <Image
                    src="/logo.svg"
                    alt="Logo"
                    width={{ base: "123px", sm: "123px", md: "190px" }}
                    height={{ base: "21px", sm: "21px", md: "35px" }}
                  />
                </Box>
              </ProgressLink>
            </HStack>

            {/* ICONS */}
            <HStack align={"center"} gap={{ base: 3, sm: 4, md: 4, lg: 8 }}>
              {/* Currency Switcher */}
              <Box display={{ base: "none", md: "block" }}>
                <CurrencySwitcher />
              </Box>

              <MenuRoot>
                <MenuTrigger asChild>
                  <Button
                    display={{ base: "none", sm: "none", md: "none" }}
                    focusRing={"none"}
                    variant="plain"
                    size="sm"
                    gap={1}
                    px={0}
                    fontSize={{
                      base: "16px",
                      "2xl": "16px",
                    }}
                    textTransform={"uppercase"}
                    fontWeight={400}
                    color={"#575757"}
                  >
                    {currency}
                    <Icon
                      as={IoIosArrowDown}
                      boxSize={{ base: 5, sm: 6, md: 6 }}
                      color={"#666"}
                    />
                  </Button>
                </MenuTrigger>
                {/* <MenuContent borderRadius={"lg"} mt={-2} zIndex={9999}>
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
                </MenuContent> */}
              </MenuRoot>

              <CustomLink
                href="/cart"
                customProp={{
                  position: "relative",
                  mr: 3,
                }}
                aria-label={`Shopping cart with ${totalItems} items`}
              >
                <motion.div
                  animate={
                    totalItems > 0
                      ? { y: [0, -8, 0, -4, 0], scale: [1, 1.15, 1, 1.08, 1] }
                      : { y: 0, scale: 1 }
                  }
                  transition={
                    totalItems > 0
                      ? {
                          duration: 1,
                          repeat: Infinity,
                          repeatDelay: 0.6,
                          ease: "easeInOut",
                        }
                      : undefined
                  }
                >
                  <Image
                    src="/cart.svg"
                    alt="cart"
                    width={"22px"}
                    height={"22px"}
                  />
                  {/* {totalItems > 0 && ( */}
                  <Badge
                    position={"absolute"}
                    top={-3}
                    right={-3}
                    bg="red.500"
                    color={"white"}
                    borderRadius="full"
                    minW={5}
                    h={5}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="xs"
                    aria-hidden="true"
                  >
                    {totalItems ?? 0}
                  </Badge>
                  {/* )} */}
                </motion.div>
              </CustomLink>

              <CustomLink href="/wishlist" aria-label={`View wishlist items`}>
                <Image
                  src="/heart.svg"
                  alt="heart"
                  width={"22px"}
                  height={"22px"}
                />
              </CustomLink>

              {/* Hover card */}
              <HoverCard.Root
                size="sm"
                open={isHoverCardOpen}
                onOpenChange={(e) => setIsHoverCardOpen(e.open)}
              >
                <HoverCard.Trigger asChild>
                  {isAuthenticated ? (
                    <HStack
                      gap={0}
                      color={"#575757"}
                      cursor={"pointer"}
                      onClick={() => setIsHoverCardOpen(true)}
                    >
                      <Text
                        minW="40px"
                        maxW={{ base: "50px", sm: "80px", md: "full" }}
                        overflow="hidden"
                        textOverflow="ellipsis"
                        whiteSpace="nowrap"
                        wordBreak="normal"
                        title={user?.firstName as string}
                      >
                        Hi, {user?.firstName}
                      </Text>
                      <GoTriangleDown />
                    </HStack>
                  ) : (
                    <HStack gap={0}>
                      <Image
                        src="/user.svg"
                        alt="user"
                        width={"22px"}
                        height={"22px"}
                        onClick={() => setIsHoverCardOpen(true)}
                      />
                      <GoTriangleDown />
                    </HStack>
                  )}
                </HoverCard.Trigger>
                <Portal>
                  <HoverCard.Positioner>
                    <HoverCard.Content minWidth="300px" boxShadow={"lg"}>
                      <HeaderHoverCard
                        setIsHoverCardOpen={setIsHoverCardOpen}
                      />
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
          <Flex align={"flex-start"} justify={"space-between"} gap={4}>
            {/* NAV LISTS */}
            <HStack
              as={"nav"}
              aria-label="Main menu"
              display={{ base: "none", sm: "none", md: "flex" }}
              align={"center"}
              gap={{ base: 4, sm: 4, md: 4, lg: 8 }}
              flexShrink={0}
            >
              <NavLink title="Home" href="/" />
              <Box position="relative" display="inline-block">
                <NavLink title="Shop" href="/shop" />
                {activeDiscount?.percentage && (
                  <Badge
                    position="absolute"
                    top={-3}
                    right={-8}
                    bg="red.400"
                    color="white"
                    borderRadius="md"
                    fontSize="10px"
                    fontWeight="600"
                    px={1.5}
                    py={0.5}
                    zIndex={1}
                    letterSpacing="tight"
                  >
                    Flash Sale
                  </Badge>
                )}
              </Box>
              <Suspense fallback={<NavLink title="Skin care" href="#" />}>
                <NavLinkMenu title="Skin care" links={skinCareOptions} />
              </Suspense>

              <Suspense fallback={<NavLink title="Bath & body" href="#" />}>
                <NavLinkMenu title="Bath & body" links={bathAndBodyOptions} />
              </Suspense>

              {/* <Suspense fallback={<NavLink title="About us" href="#" />}>
                <NavLinkMenu
                  title="About us"
                  links={[
                    { path: "company", label: "Company" },
                    { path: "ceo", label: "CEO" },
                  ]}
                />
              </Suspense> */}
              <Suspense fallback={<NavLink title="Track Order" href="#" />}>
                <NavLinkMenu
                  title="Track Order"
                  links={[
                    { path: "track-order", label: "Track Order" },
                    { path: "verify-booking", label: "Manage My Booking" },
                  ]}
                />
              </Suspense>
              <NavLink title="About Us" href="company" />
              <NavLink title="Contact us" href="/contact-us" />
            </HStack>

            {/* SEARCH */}

            <Box
              position="relative"
              width={{ base: "full", sm: "full", md: "fit-content" }}
            >
              <InputGroup
                endElement={
                  isLoading ? (
                    <Center p={4}>
                      <Spinner size="sm" color={"primary"} />
                    </Center>
                  ) : searchQuery ? (
                    <IconButton
                      aria-label="Clear search"
                      variant="ghost"
                      size="sm"
                      onClick={clearSearch}
                    >
                      <IoClose size={20} />
                    </IconButton>
                  ) : (
                    <IoSearchOutline size={20} />
                  )
                }
                zIndex={999}
                width={{ base: "full", sm: "full", md: "fit-content" }}
              >
                <Input
                  type="search"
                  placeholder="Search products"
                  aria-label="Search products"
                  role="searchbox"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  width={{ base: "full", sm: "full", md: "250px", lg: "250px" }}
                  height={{ base: "40px", sm: "40px", md: "35px" }}
                  borderRadius={"20px"}
                  focusRingColor={"primary"}
                  _focus={{ fontSize: "16px" }}
                  borderColor={"#5757574D"}
                  _placeholder={{
                    color: "#9A9A9A",
                    fontSize: "14px",
                  }}
                />
              </InputGroup>

              {/* Search results dropdown */}
              {searchResults?.data?.data && (
                <Box
                  position="absolute"
                  top="100%"
                  left={0}
                  width="100%"
                  maxWidth={{ md: "350px" }}
                  mt={2}
                  bg="white"
                  borderRadius="md"
                  boxShadow="lg"
                  zIndex={1000}
                  border="1px solid"
                  borderColor="gray.200"
                  py={2}
                >
                  {isError ? (
                    <HStack justify={"center"}>
                      <Text p={2} color="red.500" textAlign={"center"}>
                        Failed to load results
                      </Text>
                    </HStack>
                  ) : searchResults?.data?.data?.length ? (
                    <>
                      <Stack spaceY={1} separator={<Separator />}>
                        {searchResults?.data?.data
                          ?.slice(0, 5)
                          .map((product: IProduct) => (
                            <ProgressLink
                              key={product.id}
                              href={`/shop/${product.name}`}
                              onClick={clearSearch}
                            >
                              <Box
                                border={"none"}
                                focusRing={"none"}
                                textDecoration={"none"}
                                p={2}
                                _hover={{ bg: "gray.50" }}
                              >
                                <Flex align="center">
                                  <Image
                                    src={
                                      product?.images[0] ||
                                      "/placeholder-product.jpg"
                                    }
                                    alt={product?.name}
                                    boxSize="40px"
                                    objectFit="cover"
                                    mr={3}
                                    borderRadius="md"
                                  />
                                  <Box>
                                    <Text fontWeight="medium" fontSize={"14px"}>
                                      {product?.name}
                                    </Text>
                                    <Text fontSize="sm" color="gray.600">
                                      ₦{product?.price?.toLocaleString()}
                                    </Text>
                                  </Box>
                                </Flex>
                              </Box>
                            </ProgressLink>
                          ))}
                      </Stack>
                      <HStack justify={"center"}>
                        <ProgressLink
                          href={`/shop?name=${encodeURIComponent(searchQuery)}`}
                        >
                          <Box
                            p={2}
                            textAlign="center"
                            fontWeight="medium"
                            color="primary"
                            border={"none"}
                            focusRing={"none"}
                            textDecoration={"underline"}
                          >
                            View all results
                          </Box>
                        </ProgressLink>
                      </HStack>
                    </>
                  ) : debouncedQuery ? (
                    <HStack justify={"center"}>
                      <Text p={2} color="gray.500" textAlign={"center"}>
                        No products found
                      </Text>
                    </HStack>
                  ) : null}
                </Box>
              )}
            </Box>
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
                <Image src="/logo.svg" width={"163px"} height={"28px"} />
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
                  {mobileMenuLinks.map((mobileMenu, index) => (
                    <Box key={index}>
                      {mobileMenu.component === "CurrencySwitcher" ? (
                        <Box px={2} py={3}>
                          <CurrencySwitcher />
                        </Box>
                      ) : (
                        <MobileMenuItem
                          mobileMenu={mobileMenu}
                          pathname={pathname}
                        />
                      )}
                    </Box>
                  ))}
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

// First, extract the mobile menu item into its own component to properly use hooks
const MobileMenuItem = ({
  mobileMenu,
  pathname,
}: {
  mobileMenu: any;
  pathname: string;
}) => {
  const [isActiveItem, setIsActiveItem] = useState(false);
  const [isSubItemActive, setIsSubItemActive] = useState(false);

  useEffect(() => {
    // Check if main menu item is active
    const active = mobileMenu.path === pathname;
    setIsActiveItem(active);

    // Check if any submenu items are active
    if (mobileMenu.submenu) {
      const subActive = mobileMenu.submenuItems.some((subItem: any) =>
        pathname.includes(subItem.path?.split("?")[0] || "")
      );
      setIsSubItemActive(subActive);
    }
  }, [pathname, mobileMenu]);

  if (mobileMenu.submenu) {
    return (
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
            borderRadius={"none"}
            color={isActiveItem || isSubItemActive ? "primary" : "#575757"}
            borderLeft={
              isActiveItem || isSubItemActive ? "2px solid #97a97c" : "none"
            }
          >
            {mobileMenu.label}
            <Icon
              as={IoIosArrowDown}
              boxSize={6}
              color={isActiveItem || isSubItemActive ? "primary" : "#575757"}
            />
          </Button>
        </Collapsible.Trigger>
        <Collapsible.Content>
          {mobileMenu.submenuItems.map((item: any, subIndex: number) => (
            <SubMenuItem key={subIndex} item={item} pathname={pathname} />
          ))}
        </Collapsible.Content>
      </Collapsible.Root>
    );
  }

  const activeDiscountContext = useActiveDiscount();
  const activeDiscount = activeDiscountContext?.activeDiscount;
  return (
    <ProgressLink href={mobileMenu.path}>
      <Box
        style={{ textDecoration: "none" }}
        focusRing={"none"}
        width="100%"
        height={"30px"}
        px={2}
        justifyContent={"flex-start"}
        fontSize={"16px"}
        textTransform={"uppercase"}
        fontWeight={500}
        borderRadius={"none"}
        color={isActiveItem ? "primary" : "#575757"}
        borderLeft={isActiveItem ? "2px solid #97a97c" : "none"}
        display={"flex"}
        alignItems={"center"}
        position="relative"
      >
        {mobileMenu.label}
        {mobileMenu.label === "Shop" && activeDiscount?.percentage && (
          <Badge
            position="absolute"
            top={1}
            right={-3}
            bg="red.400"
            color="white"
            borderRadius="md"
            fontSize="8px"
            fontWeight="600"
            px={1.5}
            py={0.5}
            zIndex={1}
            letterSpacing="tight"
          >
            Flash Sale
          </Badge>
        )}
      </Box>
    </ProgressLink>
  );
};

const SubMenuItem = ({ item, pathname }: { item: any; pathname: string }) => {
  const [isActiveSubItem, setIsActiveSubItem] = useState(false);

  useEffect(() => {
    setIsActiveSubItem(pathname.includes(item.path?.split("=")[1] || ""));
  }, [pathname, item.path]);

  return (
    <ProgressLink href={item.path}>
      <Box
        style={{ textDecoration: "none" }}
        focusRing={"none"}
        pl="6"
        height={"30px"}
        _hover={{ bgColor: "gray.100" }}
        textAlign={"start"}
        justifyContent={"flex-start"}
        width="100%"
        fontSize={"16px"}
        fontWeight={500}
        color={isActiveSubItem ? "primary" : "#575757"}
        borderLeft={isActiveSubItem ? "2px solid #97a97c" : "none"}
        display={"flex"}
        alignItems={"center"}
      >
        {item.label}
      </Box>
    </ProgressLink>
  );
};

const NavLinkMenu = React.memo(({ title, links }: NavProps) => {
  const pathname = usePathname();

  const searchParams = useSearchParams();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const currentCategory = searchParams.get("category");
    const active = links.some((link) => {
      if (link.path.includes("category=")) {
        const linkCategory = link.path.split("category=")[1];
        return currentCategory && linkCategory
          ? decodeURIComponent(currentCategory) ===
              decodeURIComponent(linkCategory)
          : false;
      } else {
        return pathname === `/${link.path}`;
      }
    });
    setIsActive(active);
  }, [pathname, searchParams, links]);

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
          <ProgressLink href={`/${link.path}`} key={index}>
            <MenuItem
              value={link.path}
              cursor={"pointer"}
              fontSize={"12px"}
              textTransform={"uppercase"}
              fontWeight={400}
              color={"#575757"}
              _hover={{ bg: "#f0f0f0" }}
            >
              {link.label}
            </MenuItem>
          </ProgressLink>
        ))}
      </MenuContent>
    </MenuRoot>
  );
});

const NavLink = ({ href, title }: { href: string; title: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <ProgressLink href={href}>
      <Box position="relative" display="inline-block">
        <Text
          fontSize={{ base: "12px", lg: "14px", "2xl": "16px" }}
          textTransform="uppercase"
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
    </ProgressLink>
  );
};

const CustomLink = ({
  href,
  children,
  customProp,
}: {
  href: string;
  children: ReactNode;
  customProp?: any;
}) => {
  return (
    <ProgressLink href={href}>
      <Box style={{ textDecoration: "none", border: "none" }} {...customProp}>
        {children}
      </Box>
    </ProgressLink>
  );
};
