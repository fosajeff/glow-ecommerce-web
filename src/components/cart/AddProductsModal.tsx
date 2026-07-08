"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  HStack,
  IconButton,
  Image,
  Input,
  Separator,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { FiMinus } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { CustomDialog } from "../shared/dialog";
import { getOnlineStockFn } from "@/features/product/productApi";
import { useCart } from "@/features/cart/useCart";
import { useCurrency } from "@/providers/CurrencyProvider";
import { IProduct } from "@/utils/types";

interface AddProductsModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const AddProductsModal = ({ isOpen, onOpenChange }: AddProductsModalProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery] = useDebounce(searchQuery, 500);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const { formatPrice } = useCurrency();
  const { addToCart, getItemQuantity, isInCart, isAdding } = useCart();

  const {
    data: searchResults,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["checkout-product-search", debouncedQuery],
    queryFn: () =>
      getOnlineStockFn({
        page: 1,
        limit: 10,
        name: encodeURIComponent(debouncedQuery),
      }),
    enabled: !!debouncedQuery.trim(),
  });

  const products = searchResults?.data?.data || [];

  const getQuantity = (product: IProduct) => quantities[product.id] || 1;

  const setQuantity = (product: IProduct, quantity: number) => {
    const clamped = Math.max(1, Math.min(quantity, product.quantity || 1));
    setQuantities((prev) => ({ ...prev, [product.id]: clamped }));
  };

  const handleAdd = (product: IProduct) => {
    addToCart({ stockId: product.id, quantity: getQuantity(product) }, product);
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  return (
    <CustomDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="Add More Products"
      size="lg"
      scrollBehavior="inside"
      showCloseButton
      closeOnInteractOutside={false}
      onExitComplete={() => setSearchQuery("")}
    >
      <Stack gap={4}>
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          borderRadius="20px"
          focusRingColor="primary"
          borderColor="#5757574D"
          size="lg"
        />

        {isLoading ? (
          <HStack justify="center" py={6}>
            <Spinner color="primary" />
          </HStack>
        ) : isError ? (
          <Text color="red.500" textAlign="center" py={6}>
            Failed to load products. Please try again.
          </Text>
        ) : !debouncedQuery.trim() ? (
          <Text color="#575757" textAlign="center" py={6}>
            Search for a product to add it to your cart.
          </Text>
        ) : products.length === 0 ? (
          <Text color="#575757" textAlign="center" py={6}>
            No products found.
          </Text>
        ) : (
          <Stack separator={<Separator />} gap={0}>
            {products.map((product: IProduct) => {
              const outOfStock =
                product.status === "OUT_OF_STOCK" || product.quantity < 1;
              const quantity = getQuantity(product);

              return (
                <Flex key={product.id} align="center" gap={3} py={3}>
                  <Image
                    src={product.images?.[0] || "/placeholder-product.jpg"}
                    alt={product.name}
                    boxSize="56px"
                    objectFit="cover"
                    borderRadius="md"
                  />
                  <Box flex="1" minW="0">
                    <Text fontWeight={600} fontSize="14px" lineClamp={1}>
                      {product.name}
                    </Text>
                    <Text fontSize="sm" color="#575757">
                      {formatPrice(product.price || 0)}
                    </Text>
                    {outOfStock ? (
                      <Text fontSize="xs" color="red.500" fontWeight={600}>
                        Out of stock
                      </Text>
                    ) : (
                      isInCart(product.id) && (
                        <Text fontSize="xs" color="primary" fontWeight={600}>
                          In cart: {getItemQuantity(product.id)}
                        </Text>
                      )
                    )}
                  </Box>

                  {!outOfStock && (
                    <HStack gap={1} flexShrink={0}>
                      <IconButton
                        onClick={() => setQuantity(product, quantity - 1)}
                        border="0.5px solid #575757"
                        variant="outline"
                        borderRadius="full"
                        size="xs"
                      >
                        <FiMinus size={14} />
                      </IconButton>
                      <Text
                        minW="24px"
                        textAlign="center"
                        fontWeight={500}
                        fontSize="14px"
                      >
                        {quantity}
                      </Text>
                      <IconButton
                        onClick={() => setQuantity(product, quantity + 1)}
                        border="0.5px solid #575757"
                        variant="outline"
                        borderRadius="full"
                        size="xs"
                      >
                        <GoPlus size={14} />
                      </IconButton>
                    </HStack>
                  )}

                  <Button
                    borderRadius="3xl"
                    bg={outOfStock ? "gray.300" : "primary"}
                    color="white"
                    size="sm"
                    onClick={() => handleAdd(product)}
                    disabled={outOfStock}
                    _disabled={{
                      cursor: "not-allowed",
                      bg: "gray.300",
                    }}
                    loading={isAdding}
                    flexShrink={0}
                  >
                    {outOfStock ? "Out of Stock" : "Add"}
                  </Button>
                </Flex>
              );
            })}
          </Stack>
        )}
      </Stack>
    </CustomDialog>
  );
};

export default AddProductsModal;
