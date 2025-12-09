"use client";

import EmptyItem from "@/components/shared/emptyItem";
import ProductCard from "@/components/shared/productCard";
import SectionWrapper from "@/components/shared/sectionWrapper";
import TopBanner from "@/components/shared/TopBanner";
import useActiveDiscount from "@/features/discount/useActiveDiscount";
import { getOnlineStockFn } from "@/features/product/productApi";
import { IProduct, IProductCategory, IProductQueryParams } from "@/utils/types";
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
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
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
  const queryClient = useQueryClient();
  const activeDiscountContext = useActiveDiscount();

  // State for client-side filtering
  const [filters, setFilters] = useState<IProductQueryParams>(initialFilters);
  const [openMenu, setOpenMenu] = useState(false);

  // Then update your useQuery hook
  const { data, isLoading, isError, refetch } = useQuery<any, Error>({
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

  useEffect(() => {
    refetch();
  }, [searchParams]);

  const FilterList = [
    "default",
    // "popularity",
    "latest",
    "price-low-to-high",
    "price-high-to-low",
  ];

  const filterLabels = {
    default: "Default sorting",
    // popularity: "Sort by popularity",
    latest: "Sort by latest",
    "price-low-to-high": "Sort by price: low to high",
    "price-high-to-low": "Sort by price: high to low",
  };

  type GroupedCategories = {
    [key in "SKINCARE" | "BATH & BODY"]?: Array<{
      title: string;
      id: string;
      count: number;
    }>;
  };

  // Then use this type in your reduce function
  const groupedCategories = categories.reduce<GroupedCategories>(
    (acc, category) => {
      const type = category.type as CategoryType;
      if (!acc[type]) {
        acc[type] = [];
      }
      acc[type]?.push({
        title: category.name,
        id: category.id,
        count: category.stockCount || 0,
      });
      return acc;
    },
    {}
  );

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

  // Type for the filter values
  type SortFilter = (typeof FilterList)[number];

  // Function to handle sort changes
  const handleSortChange = (sortValue: SortFilter) => {
    let sortBy = "";
    let sortDirection = "";

    switch (sortValue) {
      case "latest":
        sortBy = "createdAt";
        sortDirection = "DESC";
        break;
      case "price-low-to-high":
        sortBy = "price";
        sortDirection = "ASC";
        break;
      case "price-high-to-low":
        sortBy = "price";
        sortDirection = "DESC";
        break;
      // case "popularity":
      //   sortBy = "popularity";
      //   sortDirection = "DESC";
      //   break;
      case "default":
      default:
        sortBy = "";
        sortDirection = "";
        break;
    }

    // Update filters state
    const updatedFilters = {
      ...filters,
      sort: sortValue,
      sortBy,
      sortDirection,
      page: 1,
    };

    setFilters(updatedFilters);

    // Update URL params
    const params = new URLSearchParams();
    if (sortValue !== "default") {
      // params.set("sort", sortValue);
      if (sortBy) params.set("sortBy", sortBy);
      if (sortDirection) params.set("sortDirection", sortDirection);
    }

    // Keep existing filters in URL
    if (updatedFilters.category)
      params.set("category", updatedFilters.category);
    if (updatedFilters.startPrice)
      params.set("startPrice", updatedFilters.startPrice.toString());
    if (updatedFilters.endPrice)
      params.set("endPrice", updatedFilters.endPrice.toString());

    // Update router
    isProdutCateory
      ? router.push(`/product-categories/${slug}?${params.toString()}`, {
          scroll: false,
        })
      : router.push(`/shop?${params.toString()}`, { scroll: false });
  };

  const handleFilterChange = (newFilters: Partial<IProductQueryParams>) => {
    const updatedFilters = { ...filters, ...newFilters, page: 1 };
    setFilters(updatedFilters);
    setOpenMenu(false);

    // Invalidate the query to force re-fetch
    queryClient.invalidateQueries({ queryKey: ["products"] });

    // Update URL without page reload
    const params = new URLSearchParams();
    if (updatedFilters.category)
      params.set("category", updatedFilters.category);
    if (updatedFilters.startPrice)
      params.set("startPrice", updatedFilters.startPrice.toString());
    if (updatedFilters.endPrice)
      params.set("endPrice", updatedFilters.endPrice.toString());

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
      : router.push(`/shop?${params.toString()}`, {
          scroll: false,
        });
  };

  const handleResetFilters = () => {
    handleFilterChange({
      category: isProdutCateory ? filters.category : "",
      startPrice: "0",
      endPrice: "200000",
      sort: "default",
    });
    if (isMobile) setOpenMenu(false);
  };

  const handleSliderChange = (val: number[]) => {
    const newFilters = {
      ...filters,
      startPrice: val[0].toString(),
      endPrice: val[1].toString(),
      page: 1,
    };

    setFilters(newFilters);
    queryClient.invalidateQueries({ queryKey: ["products", newFilters] });

    // Update URL
    const params = new URLSearchParams();
    params.set("startPrice", newFilters.startPrice);
    params.set("endPrice", newFilters.endPrice);
    if (newFilters.category) params.set("category", newFilters.category);

    router.push(
      isProdutCateory
        ? `/product-categories/${slug}?${params.toString()}`
        : `/shop?${params.toString()}`,
      { scroll: false }
    );
  };

  type CategoryType = "SKINCARE" | "BATH & BODY";

  return (
    <>
      <TopBanner discount={activeDiscountContext?.activeDiscount} />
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
                          onClick={() => handleSortChange(item as SortFilter)}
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
                {isProdutCateory
                  ? decodeURIComponent(slug as string)
                  : "Product Categories"}
              </Text>
              <Box as="nav" aria-label="Product categories">
                {!isProdutCateory && (
                  <Box
                    borderLeft={
                      filters.category === "" ? "1.5px solid #97a97c" : "none"
                    }
                    bg={filters.category === "" ? "main.50" : "none"}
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
                )}

                {isProdutCateory ? (
                  <Box>
                    {groupedCategories[
                      decodeURIComponent(slug as string) as CategoryType
                    ]?.map((category) => (
                      <Box
                        key={category.id}
                        borderLeft={
                          filters.category === category.title
                            ? "1.5px solid #97a97c"
                            : "none"
                        }
                        bg={
                          filters.category === category.title
                            ? "main.50"
                            : "none"
                        }
                        _hover={{ bg: "gray.100" }}
                      >
                        <Button
                          variant="plain"
                          width="100%"
                          height={"30px"}
                          px={2}
                          justifyContent={"flex-start"}
                          fontSize={"14px"}
                          // textTransform={"uppercase"}
                          fontWeight={500}
                          color={"#575757"}
                          onClick={() =>
                            handleFilterChange({
                              category: category.title,
                            })
                          }
                          aria-current={
                            filters.category === category.title
                              ? "page"
                              : undefined
                          }
                        >
                          {`${category.title}`}
                        </Button>
                      </Box>
                    ))}
                  </Box>
                ) : (
                  (Object.keys(groupedCategories) as CategoryType[]).map(
                    (type) => (
                      <Collapsible.Root key={type} defaultOpen={true}>
                        <Box>
                          <Collapsible.Trigger asChild>
                            <Button
                              variant="plain"
                              width="100%"
                              height={"30px"}
                              px={2}
                              justifyContent={"space-between"}
                              fontSize={"14px"}
                              textTransform={"uppercase"}
                              fontWeight={500}
                              color={"#575757"}
                            >
                              {type}
                              <IoIosArrowDown />
                            </Button>
                          </Collapsible.Trigger>
                        </Box>

                        <Collapsible.Content>
                          <Box pl={4}>
                            {groupedCategories[type]?.map((category) => (
                              <Box
                                key={category.id}
                                borderLeft={
                                  filters.category === category.title
                                    ? "1.5px solid #97a97c"
                                    : "none"
                                }
                                bg={
                                  filters.category === category.title
                                    ? "main.50"
                                    : "none"
                                }
                                _hover={{ bg: "gray.100" }}
                              >
                                <Button
                                  variant="plain"
                                  width="100%"
                                  height={"30px"}
                                  px={2}
                                  justifyContent={"flex-start"}
                                  fontSize={"14px"}
                                  // textTransform={"uppercase"}
                                  fontWeight={500}
                                  color={"#575757"}
                                  onClick={() =>
                                    handleFilterChange({
                                      category: category.title,
                                    })
                                  }
                                  aria-current={
                                    filters.category === category.title
                                      ? "page"
                                      : undefined
                                  }
                                >
                                  {`${category.title}`}
                                </Button>
                              </Box>
                            ))}
                          </Box>
                        </Collapsible.Content>
                      </Collapsible.Root>
                    )
                  )
                )}
              </Box>

              {/* Price range */}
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
                value={[+filters.startPrice!, +filters.endPrice!]}
                min={0}
                max={200000}
                step={500}
                onValueChange={(val) => handleSliderChange(val.value)}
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
                    ₦{filters.startPrice?.toLocaleString()}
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
                    ₦{filters.endPrice?.toLocaleString()}
                  </Text>
                </Stack>
              </HStack>
              <HStack gap={4} width="full" mt={5} justify={"center"}>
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
            </Flex>

            {/* Product Listing */}
            <Stack
              spaceY={6}
              flex={1}
              as="section"
              aria-label="Product listing"
            >
              {isError ? (
                <Box
                  role="alert"
                  aria-live="assertive"
                  textAlign="center"
                  py={10}
                >
                  <Text>Failed to load products. Please try again later.</Text>
                  <Button
                    mt={4}
                    onClick={() => router.refresh()}
                    aria-label="Retry loading products"
                    borderRadius={"20px"}
                    fontSize={{ base: "14px", sm: "16px" }}
                    fontWeight={600}
                    bg={"primary"}
                  >
                    Retry
                  </Button>
                </Box>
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
                            role="status"
                            aria-live="polite"
                            aria-label="Loading products"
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
                  {totalProducts < 1 && (
                    <EmptyItem>No product found!</EmptyItem>
                  )}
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
                  src="/logo.svg"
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
                    {isProdutCateory
                      ? decodeURIComponent(slug as string)
                      : "Product Categories"}
                  </Text>
                  <Box as="nav" aria-label="Product categories">
                    {!isProdutCateory && (
                      <Box
                        borderLeft={
                          filters.category === ""
                            ? "1.5px solid #97a97c"
                            : "none"
                        }
                        bg={filters.category === "" ? "main.50" : "none"}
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
                    )}

                    {isProdutCateory ? (
                      <Box>
                        {groupedCategories[
                          decodeURIComponent(slug as string) as CategoryType
                        ]?.map((category) => (
                          <Box
                            key={category.id}
                            borderLeft={
                              filters.category === category.title
                                ? "1.5px solid #97a97c"
                                : "none"
                            }
                            bg={
                              filters.category === category.title
                                ? "main.50"
                                : "none"
                            }
                            _hover={{ bg: "gray.100" }}
                          >
                            <Button
                              variant="plain"
                              width="100%"
                              height={"30px"}
                              px={2}
                              justifyContent={"flex-start"}
                              fontSize={"14px"}
                              // textTransform={"uppercase"}
                              fontWeight={500}
                              color={"#575757"}
                              onClick={() =>
                                handleFilterChange({
                                  category: category.title,
                                })
                              }
                              aria-current={
                                filters.category === category.title
                                  ? "page"
                                  : undefined
                              }
                            >
                              {`${category.title}`}
                            </Button>
                          </Box>
                        ))}
                      </Box>
                    ) : (
                      (Object.keys(groupedCategories) as CategoryType[]).map(
                        (type) => (
                          <Collapsible.Root key={type} defaultOpen={true}>
                            <Box>
                              <Collapsible.Trigger asChild>
                                <Button
                                  variant="plain"
                                  width="100%"
                                  height={"30px"}
                                  px={2}
                                  justifyContent={"space-between"}
                                  fontSize={"14px"}
                                  textTransform={"uppercase"}
                                  fontWeight={500}
                                  color={"#575757"}
                                >
                                  {type}
                                  <IoIosArrowDown />
                                </Button>
                              </Collapsible.Trigger>
                            </Box>

                            <Collapsible.Content>
                              <Box pl={4}>
                                {groupedCategories[type]?.map((category) => (
                                  <Box
                                    key={category.id}
                                    borderLeft={
                                      filters.category === category.title
                                        ? "1.5px solid #97a97c"
                                        : "none"
                                    }
                                    bg={
                                      filters.category === category.title
                                        ? "main.50"
                                        : "none"
                                    }
                                    _hover={{ bg: "gray.100" }}
                                  >
                                    <Button
                                      variant="plain"
                                      width="100%"
                                      height={"30px"}
                                      px={2}
                                      justifyContent={"flex-start"}
                                      fontSize={"14px"}
                                      // textTransform={"uppercase"}
                                      fontWeight={500}
                                      color={"#575757"}
                                      onClick={() =>
                                        handleFilterChange({
                                          category: category.title,
                                        })
                                      }
                                      aria-current={
                                        filters.category === category.title
                                          ? "page"
                                          : undefined
                                      }
                                    >
                                      {`${category.title}`}
                                    </Button>
                                  </Box>
                                ))}
                              </Box>
                            </Collapsible.Content>
                          </Collapsible.Root>
                        )
                      )
                    )}
                  </Box>

                  {/* Price range */}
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
                    value={[+filters.startPrice!, +filters.endPrice!]}
                    min={0}
                    max={200000}
                    step={500}
                    onValueChange={(val) =>
                      handleFilterChange({
                        startPrice: val.value[0]?.toString(),
                        endPrice: val.value[1]?.toString(),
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
                        ₦{filters.startPrice?.toLocaleString()}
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
                        ₦{filters.endPrice?.toLocaleString()}
                      </Text>
                    </Stack>
                  </HStack>
                  <HStack gap={4} width="full" mt={5} justify={"center"}>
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
