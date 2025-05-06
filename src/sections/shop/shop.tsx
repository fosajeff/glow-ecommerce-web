"use client";

import ProductCard from "@/components/shared/productCard";
import SectionWrapper from "@/components/shared/sectionWrapper";
import {
  Box,
  Button,
  ButtonGroup,
  CloseButton,
  Collapsible,
  Drawer,
  Flex,
  HStack,
  Icon,
  IconButton,
  Image,
  Menu,
  Pagination,
  Portal,
  Slider,
  Stack,
  Text,
  useBreakpointValue,
  VStack,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const ShopSection = () => {
  const [Filter, setFilter] = useState("Default sorting");
  const [openMenu, setOpenMenu] = useState(false);
  const [range, setRange] = useState<number[]>([5000, 60000]);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const handleRangeChange = (newRange: number[]) => {
    setRange(newRange);
  };

  const FilterList = [
    "Sort by popularity",
    "Sort by latest",
    "Sort by price: low to high",
    "Sort by price: high to low",
  ];

  const products = [
    { value: 200, title: "All products" },
    {
      value: 45,
      title: "Skincare",
      submenu: true,
      submenuItems: [
        {
          value: 20,
          title: "Cleaner & Toner",
        },
        {
          value: 23,
          title: "Eye care",
        },
        {
          value: 23,
          title: "Face cream",
        },
        {
          value: 23,
          title: "Face wash",
        },
        {
          value: 23,
          title: "Lip care",
        },
      ],
    },
    {
      value: 45,
      title: "Bath & Body",
      submenu: true,
      submenuItems: [
        {
          value: 20,
          title: "Cleaner & Toner",
        },
        {
          value: 23,
          title: "Eye care",
        },
        {
          value: 23,
          title: "Face cream",
        },
        {
          value: 23,
          title: "Face wash",
        },
        {
          value: 23,
          title: "Lip care",
        },
      ],
    },
  ];

  const filteredFilterList = FilterList?.filter((item) => item !== Filter);
  return (
    <>
      <SectionWrapper bg="white">
        <Stack width={"full"} py={6} spaceY={4}>
          <HStack justify={"space-between"}>
            {isMobile ? (
              <Button
                variant="plain"
                size="sm"
                height="36px"
                fontSize={"14px"}
                color={"#575757"}
                py={0}
                border={"0.5px solid #5757574D"}
                focusRing={"none"}
                borderRadius={"3xl"}
                onClick={() => setOpenMenu(true)}
              >
                Filter
                <Image src="/Filter.svg" width={"12px"} height={"12px"} />
              </Button>
            ) : (
              <Text fontSize={"14px"} color={"#575757"}>
                Showing{" "}
                <Text
                  as={"span"}
                  fontSize={"14px"}
                  color={"#000"}
                  fontWeight={600}
                >
                  1 - 50
                </Text>{" "}
                of{" "}
                <Text
                  as={"span"}
                  fontSize={"14px"}
                  color={"#000"}
                  fontWeight={600}
                >
                  200
                </Text>{" "}
                results
              </Text>
            )}

            <Menu.Root positioning={{ placement: "bottom-start" }}>
              <Menu.Trigger asChild>
                <Button
                  variant="plain"
                  size="sm"
                  height="36px"
                  fontSize={"14px"}
                  color={"#575757"}
                  py={0}
                  border={"0.5px solid #5757574D"}
                  focusRing={"none"}
                  borderRadius={"3xl"}
                >
                  {Filter}
                  <Icon as={IoIosArrowDown} boxSize={4} color={"#575757"} />
                </Button>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content>
                    {filteredFilterList.map((item, index) => (
                      <Menu.Item
                        key={index}
                        value={item}
                        onClick={() => setFilter(item)}
                        cursor={"pointer"}
                        fontSize={"12px"}
                        textTransform={"uppercase"}
                        fontWeight={400}
                        color={"#575757"}
                      >
                        {item}
                      </Menu.Item>
                    ))}
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </HStack>

          <Flex
            width={"full"}
            align={"flex-start"}
            gap={4}
            justify={"space-between"}
          >
            {/* Filter Card */}
            <Flex
              hideBelow={"md"}
              width={"300px"}
              borderRadius={"4xl"}
              border={"1.5px solid #1E1E1E26"}
              direction={"column"}
              overflow={"hidden"}
              position={"relative"}
              px={3}
              py={8}
            >
              <Text
                as="h2"
                fontSize={"20px"}
                fontWeight={400}
                fontFamily={"var(--font-dm-serif-display)"}
                color={"#3E3E3E"}
                mb={5}
              >
                Product Categories
              </Text>

              <Box>
                {products.map((product, index) => (
                  <Box key={index}>
                    {product.submenu ? (
                      // Render a collapsible component for products with a submenu
                      <Collapsible.Root>
                        <Collapsible.Trigger
                          asChild
                          borderRadius={"none"}
                          borderLeft={
                            index == 1 ? "1.5px solid #3A6E3D" : "none"
                          }
                        >
                          <Button
                            variant="plain"
                            width="100%"
                            height={"30px"}
                            px={2}
                            justifyContent="space-between"
                            fontSize={"14px"}
                            textTransform={"uppercase"}
                            fontWeight={500}
                            color={"#575757"}
                          >
                            {`${product.title} (${product.value})`}
                            <Icon
                              as={IoIosArrowDown}
                              boxSize={4}
                              color={"#575757"}
                            />
                          </Button>
                        </Collapsible.Trigger>
                        <Collapsible.Content>
                          {product.submenuItems.map((item, subIndex) => (
                            <Box key={subIndex}>
                              <Button
                                pl="6"
                                height={"30px"}
                                _hover={{ bgColor: "gray.100" }}
                                variant="plain"
                                textAlign={"start"}
                                justifyContent={"flex-start"}
                                width="100%"
                                fontSize={"14px"}
                                fontWeight={500}
                                color={"#575757"}
                              >
                                {`${item.title} (${item.value})`}
                              </Button>
                            </Box>
                          ))}
                        </Collapsible.Content>
                      </Collapsible.Root>
                    ) : (
                      // Render a simple button for products without a submenu
                      <Button
                        variant="plain"
                        width="100%"
                        height={"30px"}
                        px={2}
                        justifyContent={"flex-start"}
                        fontSize={"14px"}
                        textTransform={"uppercase"}
                        fontWeight={500}
                        color={"#575757"}
                      >
                        {`${product.title} (${product.value})`}
                      </Button>
                    )}
                  </Box>
                ))}
              </Box>

              <Text
                as="h2"
                fontSize={"20px"}
                fontWeight={400}
                fontFamily={"var(--font-dm-serif-display)"}
                color={"#3E3E3E"}
                mb={5}
                mt={8}
              >
                Price Range (₦)
              </Text>

              <Slider.Root
                size={"sm"}
                maxW="md"
                defaultValue={[5000, 60000]}
                min={5000}
                max={60000}
                step={500}
                onValueChange={(val) => handleRangeChange(val.value)}
                minStepsBetweenThumbs={8}
              >
                <Slider.Control focusRing={"none"} border={"none"}>
                  <Slider.Track bg={"secondary"}>
                    <Slider.Range bg={"primary"} />
                  </Slider.Track>

                  <Slider.Thumb
                    index={0}
                    bg={"primary"}
                    borderColor={"primary"}
                  >
                    <Slider.HiddenInput />
                  </Slider.Thumb>
                  <Slider.Thumb
                    index={1}
                    bg={"primary"}
                    borderColor={"primary"}
                  >
                    <Slider.HiddenInput />
                  </Slider.Thumb>
                </Slider.Control>
              </Slider.Root>

              <HStack justify={"space-between"}>
                <Stack spaceY={0} gap={0}>
                  <Text fontSize={"10px"} fontWeight={400} color={"#575757"}>
                    Min
                  </Text>
                  <Text fontSize={"12px"} fontWeight={400} color={"#1E1E1E"}>
                    ₦{range[0]?.toLocaleString()}
                  </Text>
                </Stack>
                <Stack spaceY={0} gap={0}>
                  <Text
                    textAlign={"right"}
                    fontSize={"10px"}
                    fontWeight={400}
                    color={"#575757"}
                  >
                    Max
                  </Text>
                  <Text fontSize={"12px"} fontWeight={400} color={"#1E1E1E"}>
                    ₦{range[1]?.toLocaleString()}
                  </Text>
                </Stack>
              </HStack>
            </Flex>

            {/* List Products */}
            <Stack spaceY={6}>
              <Box
                display={"grid"}
                gridTemplateColumns={{
                  base: "repeat(2, 1fr)",
                  sm: "repeat(3, 1fr)",
                }}
                gap={{ base: 2, sm: 4 }}
              >
                <ProductCard
                  productId="1"
                  productName={"SMALL BRIGHTENING MILK GLOWING SOAP"}
                  price={14000}
                  imageSrc={"/product1.webp"}
                  hasOldPrice
                  oldPrice={20000}
                  percentage={"-30"}
                  rating={"4.8"}
                />
                <ProductCard
                  productId="2"
                  productName={"SMALL BRIGHTENING MILK GLOWING SOAP"}
                  price={14000}
                  imageSrc={"/product2.webp"}
                  rating={"4.8"}
                />
                <ProductCard
                  productId="3"
                  productName={"SMALL BRIGHTENING MILK GLOWING SOAP"}
                  price={14000}
                  imageSrc={"/product3.webp"}
                  hasOldPrice
                  oldPrice={20000}
                  percentage={"-30"}
                  rating={"4.8"}
                />
                <ProductCard
                  productId="4"
                  productName={"SMALL BRIGHTENING MILK GLOWING SOAP"}
                  price={14000}
                  imageSrc={"/product4.webp"}
                  hasOldPrice
                  oldPrice={20000}
                  percentage={"-30"}
                  rating={"4.8"}
                  outOfStock
                />
                <ProductCard
                  productId="5"
                  productName={"SMALL BRIGHTENING MILK GLOWING SOAP"}
                  price={14000}
                  imageSrc={"/product1.webp"}
                  hasOldPrice
                  oldPrice={20000}
                  percentage={"-30"}
                  rating={"4.8"}
                />
                <ProductCard
                  productId="6"
                  productName={"SMALL BRIGHTENING MILK GLOWING SOAP"}
                  price={14000}
                  imageSrc={"/product2.webp"}
                  rating={"4.8"}
                />
              </Box>
              <VStack>
                <Pagination.Root count={20} pageSize={5} defaultPage={1}>
                  <ButtonGroup variant="ghost" size="xs">
                    <Pagination.Context>
                      {({ pages }) =>
                        pages.map((page, index) =>
                          page.type === "page" ? (
                            <Pagination.Item key={index} {...page} asChild>
                              <IconButton
                                variant={{
                                  base: "ghost",
                                  _selected: "outline",
                                }}
                                borderRadius={"full"}
                                aria-label={`Page ${page.value}`}
                                bg={{
                                  base: "transparent",
                                  _selected: "secondary",
                                }}
                                borderColor={{
                                  base: "#1E1E1E33",
                                  _selected: "primary",
                                }}
                              >
                                {page.value}
                              </IconButton>
                            </Pagination.Item>
                          ) : (
                            <Pagination.Ellipsis
                              key={index}
                              index={index}
                              asChild
                            >
                              <IconButton
                                borderRadius={"full"}
                                variant="ghost"
                                aria-label="More pages"
                              >
                                ...
                              </IconButton>
                            </Pagination.Ellipsis>
                          )
                        )
                      }
                    </Pagination.Context>

                    <Pagination.PrevTrigger asChild>
                      <IconButton
                        aria-label="Previous page"
                        variant={"outline"}
                        size={"md"}
                        borderRadius={"full"}
                      >
                        <LuChevronLeft />
                      </IconButton>
                    </Pagination.PrevTrigger>

                    <Pagination.NextTrigger asChild>
                      <IconButton
                        aria-label="Next page"
                        variant={"outline"}
                        size={"md"}
                        borderRadius={"full"}
                        borderColor={"#1E1E1E33"}
                        bg={{
                          base: "transparent",
                          _hover: "secondary",
                        }}
                      >
                        <LuChevronRight />
                      </IconButton>
                    </Pagination.NextTrigger>
                  </ButtonGroup>
                </Pagination.Root>
              </VStack>
            </Stack>
          </Flex>
        </Stack>
      </SectionWrapper>

      {/* MOBILE MENU */}
      <Drawer.Root
        open={openMenu}
        onOpenChange={(e) => setOpenMenu(e.open)}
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
                <Flex
                  width={"full"}
                  borderRadius={"4xl"}
                  border={"1.5px solid #1E1E1E26"}
                  direction={"column"}
                  overflow={"hidden"}
                  position={"relative"}
                  px={3}
                  py={8}
                >
                  <Text
                    as="h2"
                    fontSize={"20px"}
                    fontWeight={400}
                    fontFamily={"var(--font-dm-serif-display)"}
                    color={"#3E3E3E"}
                    mb={5}
                  >
                    Product Categories
                  </Text>

                  <Box>
                    {products.map((product, index) => (
                      <Box key={index}>
                        {product.submenu ? (
                          // Render a collapsible component for products with a submenu
                          <Collapsible.Root>
                            <Collapsible.Trigger
                              asChild
                              borderRadius={"none"}
                              borderLeft={
                                index == 1 ? "1.5px solid #3A6E3D" : "none"
                              }
                            >
                              <Button
                                variant="plain"
                                width="100%"
                                height={"30px"}
                                px={2}
                                justifyContent="space-between"
                                fontSize={"14px"}
                                textTransform={"uppercase"}
                                fontWeight={500}
                                color={"#575757"}
                              >
                                {`${product.title} (${product.value})`}
                                <Icon
                                  as={IoIosArrowDown}
                                  boxSize={4}
                                  color={"#575757"}
                                />
                              </Button>
                            </Collapsible.Trigger>
                            <Collapsible.Content>
                              {product.submenuItems.map((item, subIndex) => (
                                <Box key={subIndex}>
                                  <Button
                                    pl="6"
                                    height={"30px"}
                                    _hover={{ bgColor: "gray.100" }}
                                    variant="plain"
                                    textAlign={"start"}
                                    justifyContent={"flex-start"}
                                    width="100%"
                                    fontSize={"14px"}
                                    fontWeight={500}
                                    color={"#575757"}
                                  >
                                    {`${item.title} (${item.value})`}
                                  </Button>
                                </Box>
                              ))}
                            </Collapsible.Content>
                          </Collapsible.Root>
                        ) : (
                          // Render a simple button for products without a submenu
                          <Button
                            variant="plain"
                            width="100%"
                            height={"30px"}
                            px={2}
                            justifyContent={"flex-start"}
                            fontSize={"14px"}
                            textTransform={"uppercase"}
                            fontWeight={500}
                            color={"#575757"}
                          >
                            {`${product.title} (${product.value})`}
                          </Button>
                        )}
                      </Box>
                    ))}
                  </Box>

                  <Text
                    as="h2"
                    fontSize={"20px"}
                    fontWeight={400}
                    fontFamily={"var(--font-dm-serif-display)"}
                    color={"#3E3E3E"}
                    mb={5}
                    mt={8}
                  >
                    Price Range (₦)
                  </Text>

                  <Slider.Root
                    size={"sm"}
                    maxW="md"
                    defaultValue={[5000, 60000]}
                    min={5000}
                    max={60000}
                    step={500}
                    onValueChange={(val) => handleRangeChange(val.value)}
                    minStepsBetweenThumbs={8}
                  >
                    <Slider.Control focusRing={"none"} border={"none"}>
                      <Slider.Track bg={"secondary"}>
                        <Slider.Range bg={"primary"} />
                      </Slider.Track>

                      <Slider.Thumb
                        index={0}
                        bg={"primary"}
                        borderColor={"primary"}
                      >
                        <Slider.HiddenInput />
                      </Slider.Thumb>
                      <Slider.Thumb
                        index={1}
                        bg={"primary"}
                        borderColor={"primary"}
                      >
                        <Slider.HiddenInput />
                      </Slider.Thumb>
                    </Slider.Control>
                  </Slider.Root>

                  <HStack justify={"space-between"}>
                    <Stack spaceY={0} gap={0}>
                      <Text
                        fontSize={"10px"}
                        fontWeight={400}
                        color={"#575757"}
                      >
                        Min
                      </Text>
                      <Text
                        fontSize={"12px"}
                        fontWeight={400}
                        color={"#1E1E1E"}
                      >
                        ₦{range[0]?.toLocaleString()}
                      </Text>
                    </Stack>
                    <Stack spaceY={0} gap={0}>
                      <Text
                        textAlign={"right"}
                        fontSize={"10px"}
                        fontWeight={400}
                        color={"#575757"}
                      >
                        Max
                      </Text>
                      <Text
                        fontSize={"12px"}
                        fontWeight={400}
                        color={"#1E1E1E"}
                      >
                        ₦{range[1]?.toLocaleString()}
                      </Text>
                    </Stack>
                  </HStack>
                  <HStack gap={4} width="full" mt={8}>
                    <Button
                      flex={1}
                      borderRadius={"20px"}
                      fontSize={{ base: "14px", sm: "16px" }}
                      fontWeight={600}
                      variant="outline"
                      border={"1px solid #1E1E1E4D"}
                      // onClick={() => setIsChangePasswordOpen(false)}
                    >
                      Reset filters
                    </Button>
                    <Button
                      flex={1}
                      borderRadius={"20px"}
                      color={"white"}
                      bg={"primary"}
                      fontSize={{ base: "14px", sm: "16px" }}
                      fontWeight={600}
                      border={"1px solid #1E1E1E4D"}
                    >
                      Apply filters
                    </Button>
                  </HStack>
                </Flex>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </>
  );
};

export default ShopSection;
