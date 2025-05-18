// features/cart/useCart.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addToCartFn,
  removeFromCartFn,
  clearCartFn,
  getCartsFn,
} from "./cartApi";
import { toaster } from "@/components/ui/toaster";

interface CartItem {
  stockId: string;
  quantity: number;
}

export const useCart = () => {
  const queryClient = useQueryClient();

  // Fetch current cart
  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: getCartsFn,
  });

  // Add to cart mutation
  const addMutation = useMutation({
    mutationFn: addToCartFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toaster.create({
        title: "Item added to cart",
        type: "success",
      });
    },
  });

  // Use this to increase quantity
  const increaseMutation = useMutation({
    mutationFn: addToCartFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  // Remove from cart mutation
  const removeMutation = useMutation({
    mutationFn: removeFromCartFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  // Use this to decrease quantity
  const decreaseMutation = useMutation({
    mutationFn: removeFromCartFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  // Clear cart mutation
  const clearMutation = useMutation({
    mutationFn: clearCartFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toaster.create({
        title: "Cart cleared",
        type: "success",
      });
    },
  });

  // Helper functions
  const getItemQuantity = (stockId: string) => {
    return (
      cartQuery.data?.data?.data?.find(
        (item: CartItem) => item.stockId === stockId
      )?.quantity || 0
    );
  };

  const isInCart = (stockId: string) => {
    return getItemQuantity(stockId) > 0;
  };

  return {
    cart: cartQuery.data?.data?.data,
    items: cartQuery.data?.data?.data || [],
    totalItems: cartQuery.data?.data?.pagination?.total || 0,
    isLoading: cartQuery.isLoading,
    isAdding: addMutation.isPending,
    isRemoving: removeMutation.isPending,
    isClearing: clearMutation.isPending,
    addToCart: addMutation.mutate,
    increaseQuantity: increaseMutation.mutate,
    decreaseQuantity: decreaseMutation.mutate,
    removeFromCart: removeMutation.mutate,
    clearCart: clearMutation.mutate,
    getItemQuantity,
    isInCart,
  };
};
