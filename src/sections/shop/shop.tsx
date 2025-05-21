"use client";

import EmptyItem from "@/components/shared/emptyItem";
import ProductCard from "@/components/shared/productCard";
import SectionWrapper from "@/components/shared/sectionWrapper";
import { getOnlineStockFn } from "@/features/product/productApi";
import {
  IPagination,
  IProduct,
  IProductCategory,
  IProductQueryParams,
} from "@/utils/types";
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
import { useQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface ShopSectionProps {
  categories: IProductCategory[];
  initialProducts: IProduct[];
  initialPagination: {
    total: number;
    page: number;
    hasNext: boolean;
    hasPrev: boolean;
    limit: number;
  };
  initialFilters: IProductQueryParams;
  isProdutCateory?: boolean;
  slug?: string;
}

const ShopSection = ({
  categories,
  initialProducts,
  initialPagination,
  initialFilters,
  isProdutCateory = false,
  slug,
}: ShopSectionProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isMobile = useBreakpointValue({ base: true, md: false });

  // State for client-side filtering
  const [filters, setFilters] = useState<IProductQueryParams>(initialFilters);
  const [openMenu, setOpenMenu] = useState(false);

  // Then update your useQuery hook
  const { data, isLoading, isError } = useQuery<any, Error>({
    queryKey: ["products", filters],
    queryFn: async () => {
      const response = await getOnlineStockFn(filters);
      return {
        data: response?.data?.data,
        pagination: response?.data?.pagination,
      };
    },
    initialData: {
      data: initialProducts,
      pagination: initialPagination,
    },
  });

  const FilterList = [
    "default",
    "popularity",
    "latest",
    "price-low-to-high",
    "price-high-to-low",
  ];

  const filterLabels = {
    default: "Default sorting",
    popularity: "Sort by popularity",
    latest: "Sort by latest",
    "price-low-to-high": "Sort by price: low to high",
    "price-high-to-low": "Sort by price: high to low",
  };

  // Format categories for the UI with actual counts from API if available
  const formattedCategories = categories.map((category) => ({
    title: category.name,
    id: category.id,
    count: category.stockCount || 0,
    submenu: false,
  }));

  const products = data?.data || initialProducts;
  const pagination = data?.pagination || initialPagination;
  const totalProducts = pagination.total;

  const handleFilterChange = (newFilters: Partial<IProductQueryParams>) => {
    const updatedFilters = { ...filters, ...newFilters, page: 1 };
    setFilters(updatedFilters);

    // Update URL without page reload
    const params = new URLSearchParams();
    if (updatedFilters.category)
      params.set("category", updatedFilters.category);
    if (updatedFilters.minPrice)
      params.set("minPrice", updatedFilters.minPrice.toString());
    if (updatedFilters.maxPrice)
      params.set("maxPrice", updatedFilters.maxPrice.toString());
    if (updatedFilters.sort && updatedFilters.sort !== "default")
      params.set("sort", updatedFilters.sort);

    isProdutCateory
      ? router.push(`/product-categories/${slug}?${params.toString()}`, {
          scroll: false,
        })
      : router.push(`/shop?${params.toString()}`, { scroll: false });
  };

  const handlePageChange = (page: number) => {
    const updatedFilters = { ...filters, page };
    setFilters(updatedFilters);

    // Update URL with page number
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());

    isProdutCateory
      ? router.push(`/product-categories/${slug}?${params.toString()}`, {
          scroll: false,
        })
      : router.push(`/shop?${params.toString()}`, { scroll: false });
  };

  const handleResetFilters = () => {
    handleFilterChange({
      category: "",
      minPrice: 0,
      maxPrice: 60000,
      sort: "default",
    });
    if (isMobile) setOpenMenu(false);
  };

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
                aria-label="Open filters menu"
              >
                Filter
                <Image
                  src="/Filter.svg"
                  width={"12px"}
                  height={"12px"}
                  alt=""
                />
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
                  {(filters.page! - 1) * filters.limit! + 1} -{" "}
                  {Math.min(filters.page! * filters.limit!, totalProducts)}
                </Text>{" "}
                of{" "}
                <Text
                  as={"span"}
                  fontSize={"14px"}
                  color={"#000"}
                  fontWeight={600}
                >
                  {totalProducts}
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
                  aria-label="Sort products"
                >
                  {filterLabels[filters.sort as keyof typeof filterLabels] ??
                    "Unknown sort"}
                  <Icon as={IoIosArrowDown} boxSize={4} color={"#575757"} />
                </Button>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content>
                    {FilterList.filter((item) => item !== filters.sort).map(
                      (item) => (
                        <Menu.Item
                          key={item}
                          value={item}
                          onClick={() => handleFilterChange({ sort: item })}
                          cursor={"pointer"}
                          fontSize={"12px"}
                          textTransform={"uppercase"}
                          fontWeight={400}
                          color={"#575757"}
                          aria-label={`Sort by ${item}`}
                        >
                          {filterLabels[item as keyof typeof filterLabels]}
                        </Menu.Item>
                      )
                    )}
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
            {/* Filter Card - Desktop */}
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
              as="aside"
              aria-label="Product filters"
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

              <Box as="nav" aria-label="Product categories">
                <Box
                  borderLeft={
                    filters.category === "" ? "1.5px solid #3A6E3D" : "none"
                  }
                >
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
                    onClick={handleResetFilters}
                    aria-current={filters.category === "" ? "page" : undefined}
                  >
                    ALL PRODUCTS
                  </Button>
                </Box>
                {formattedCategories.map((category) => (
                  <Box key={category.id}>
                    <Box
                      borderLeft={
                        filters.category === category.title
                          ? "1.5px solid #3A6E3D"
                          : "none"
                      }
                    >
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
                        onClick={() =>
                          handleFilterChange({ category: category.title })
                        }
                        aria-current={
                          filters.category === category.title
                            ? "page"
                            : undefined
                        }
                      >
                        {`${category.title} (${category.count})`}
                      </Button>
                    </Box>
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
                value={[filters.minPrice!, filters.maxPrice!]}
                min={0}
                max={60000}
                step={500}
                onValueChange={(val) =>
                  handleFilterChange({
                    minPrice: val.value[0],
                    maxPrice: val.value[1],
                  })
                }
                minStepsBetweenThumbs={8}
                aria-label={["Price", "range", "slider"]}
              >
                <Slider.Control focusRing={"none"} border={"none"}>
                  <Slider.Track bg={"secondary"}>
                    <Slider.Range bg={"primary"} />
                  </Slider.Track>

                  <Slider.Thumb
                    index={0}
                    bg={"primary"}
                    borderColor={"primary"}
                    aria-label="Minimum price"
                  >
                    <Slider.HiddenInput />
                  </Slider.Thumb>
                  <Slider.Thumb
                    index={1}
                    bg={"primary"}
                    borderColor={"primary"}
                    aria-label="Maximum price"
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
                    ₦{filters.minPrice?.toLocaleString()}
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
                    ₦{filters.maxPrice?.toLocaleString()}
                  </Text>
                </Stack>
              </HStack>

              {filters.category && (
                <HStack gap={4} width="full" mt={8} justify={"center"}>
                  <Button
                    flex={1}
                    borderRadius={"20px"}
                    fontSize={{ base: "14px", sm: "16px" }}
                    fontWeight={600}
                    variant="outline"
                    border={"1px solid #1E1E1E4D"}
                    onClick={handleResetFilters}
                    aria-label="Reset all filters"
                  >
                    Reset filters
                  </Button>
                </HStack>
              )}
            </Flex>

            {/* Product Listing */}
            <Stack
              spaceY={6}
              flex={1}
              as="section"
              aria-label="Product listing"
            >
              {isError ? (
                <Text textAlign="center" py={10}>
                  Failed to load products. Please try again later.
                </Text>
              ) : (
                <>
                  <Box
                    display={"grid"}
                    gridTemplateColumns={{
                      base: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)",
                    }}
                    gap={{ base: 2, sm: 4 }}
                    role="list"
                    aria-label="Products"
                  >
                    {isLoading
                      ? Array.from({ length: 6 }).map((_, index) => (
                          <Box
                            key={index}
                            height="300px"
                            bg="gray.100"
                            borderRadius="2xl"
                            aria-hidden="true"
                          />
                        ))
                      : products.map((product: IProduct) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                  </Box>

                  {totalProducts > 0 && (
                    <VStack>
                      <Pagination.Root
                        count={totalProducts}
                        pageSize={filters.limit}
                        page={filters.page}
                        onPageChange={(val) => handlePageChange(val.page)}
                        aria-label="Product pagination"
                      >
                        <ButtonGroup variant="ghost" size="xs">
                          <Pagination.Context>
                            {({ pages }) =>
                              pages.map((page, index) =>
                                page.type === "page" ? (
                                  <Pagination.Item
                                    key={index}
                                    {...page}
                                    asChild
                                  >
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
                              // isDisabled={filters.page === 1}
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
                              // isDisabled={filters?.page >= pagination.pages}
                            >
                              <LuChevronRight />
                            </IconButton>
                          </Pagination.NextTrigger>
                        </ButtonGroup>
                      </Pagination.Root>
                    </VStack>
                  )}
                  {totalProducts < 1 && <EmptyItem>No data found!</EmptyItem>}
                </>
              )}
            </Stack>
          </Flex>
        </Stack>
      </SectionWrapper>

      {/* MOBILE FILTER DRAWER */}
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
                <Image
                  src="logo.svg"
                  width={"163px"}
                  height={"28px"}
                  alt="Store Logo"
                />
                <Drawer.CloseTrigger asChild width={"fit-content"}>
                  <CloseButton
                    p={0}
                    width={"fit-content"}
                    height={"fit-content"}
                    color={"#666"}
                    focusRing={"none"}
                    border={"none"}
                    aria-label="Close filters"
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
                  as="nav"
                  aria-label="Mobile filters"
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
                    <Box
                      borderLeft={
                        filters.category === "" ? "1.5px solid #3A6E3D" : "none"
                      }
                    >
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
                        onClick={handleResetFilters}
                        aria-current={
                          filters.category === "" ? "page" : undefined
                        }
                      >
                        ALL PRODUCTS
                      </Button>
                    </Box>
                    {formattedCategories.map((category) => (
                      <Box key={category.id}>
                        <Box
                          borderLeft={
                            filters.category === category.id
                              ? "1.5px solid #3A6E3D"
                              : "none"
                          }
                        >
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
                            onClick={() =>
                              handleFilterChange({ category: category.id })
                            }
                            aria-current={
                              filters.category === category.id
                                ? "page"
                                : undefined
                            }
                          >
                            {`${category.title} (${category.count})`}
                          </Button>
                        </Box>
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
                    value={[filters?.minPrice!, filters?.maxPrice!]}
                    min={0}
                    max={60000}
                    step={500}
                    onValueChange={(val) =>
                      handleFilterChange({
                        minPrice: val.value[0],
                        maxPrice: val.value[1],
                      })
                    }
                    minStepsBetweenThumbs={8}
                    aria-label={["Mobile", "price", "range", "slider"]}
                  >
                    <Slider.Control focusRing={"none"} border={"none"}>
                      <Slider.Track bg={"secondary"}>
                        <Slider.Range bg={"primary"} />
                      </Slider.Track>

                      <Slider.Thumb
                        index={0}
                        bg={"primary"}
                        borderColor={"primary"}
                        aria-label="Mobile minimum price"
                      >
                        <Slider.HiddenInput />
                      </Slider.Thumb>
                      <Slider.Thumb
                        index={1}
                        bg={"primary"}
                        borderColor={"primary"}
                        aria-label="Mobile maximum price"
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
                        ₦{filters.minPrice?.toLocaleString()}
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
                        ₦{filters?.maxPrice?.toLocaleString()}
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
                      onClick={handleResetFilters}
                      aria-label="Reset all filters"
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
                      onClick={() => setOpenMenu(false)}
                      aria-label="Apply filters"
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
