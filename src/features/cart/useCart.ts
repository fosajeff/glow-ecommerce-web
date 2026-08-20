// features/cart/useCart.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addToCartFn,
  removeFromCartFn,
  clearCartFn,
  getCartsFn,
} from "./cartApi";
import { toaster } from "@/components/ui/toaster";
import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  removeItem,
  clearCart,
  updateItemQuantity,
} from "./cartSlice";
import { useAuth } from "../auth/useAuth";
import { RootState } from "@/store";

interface CartItem {
  stockId: string;
  quantity: number;
}

export const useCart = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const localCartItems = useSelector(
    (state: RootState) => state.jennysGlowCart.items
  );

  // Fetch current cart from server if authenticated
  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: () => getCartsFn({ page: 1, limit: 50 }),
    enabled: isAuthenticated,
  });

  // Combined items - server items when authenticated, local items when not

  const syncLocalCartToServer = async () => {
    if (!isAuthenticated || localCartItems.length === 0) return;

    try {
      // Get current server cart
      const serverCart = await queryClient.fetchQuery({
        queryKey: ["cart"],
        queryFn: () => getCartsFn(),
      });

      const serverCartItems = serverCart?.data?.data?.data || [];

      for (const localItem of localCartItems) {
        const serverItem = serverCartItems.find(
          (item: any) => item.stockId === localItem.stockId
        );

        if (!serverItem) {
          // Product not on server at all — add full local quantity
          await addToCartFn({
            stockId: localItem.stockId,
            quantity: localItem.quantity,
          });
        } else if (localItem.quantity > serverItem.quantity) {
          // Server has less quantity — add only the difference
          const delta = localItem.quantity - serverItem.quantity;
          await addToCartFn({
            stockId: localItem.stockId,
            quantity: delta,
          });
        }
        // If local.quantity <= server.quantity, do nothing (already synced or over)
      }

      // Clear local cart after successful sync
      dispatch(clearCart());
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    } catch (error) {
      console.error("Failed to sync local cart:", error);
    }
  };

  const items = isAuthenticated
    ? cartQuery.data?.data?.data || []
    : localCartItems;

  // Add to cart mutation
  const addMutation = useMutation({
    mutationFn: addToCartFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toaster.create({
        title: "Item added to cart",
        type: "success",
        duration: 1500,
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
    if (isAuthenticated) {
      return (
        cartQuery.data?.data?.data?.find(
          (item: CartItem) => item.stockId === stockId
        )?.quantity || 0
      );
    } else {
      return (
        localCartItems?.find((item) => item.stockId === stockId)?.quantity || 0
      );
    }
  };

  const isInCart = (stockId: string) => {
    return getItemQuantity(stockId) > 0;
  };

  // Unified cart operations that work for both auth and non-auth users
  const addToCart = (
    payload: { stockId: string; quantity: number },
    stock?: any
  ) => {
    if (isAuthenticated) {
      addMutation.mutate(payload);
    } else {
      if (!stock) {
        console.error("Stock data is required for local cart");
        return;
      }
      dispatch(
        addItem({
          stockId: payload.stockId,
          quantity: payload.quantity,
          stockName: stock.name,
          stockPrice: stock.price,
          currency: stock.currency,
          stock: {
            id: stock.id,
            name: stock.name,
            images: stock.images,
            quantity: stock.quantity,
            weight: stock.weight,
            price: stock.price,
            currency: stock.currency,
            description: stock.description,
          },
        })
      );
      toaster.create({
        title: "Item added to cart",
        type: "success",
        duration: 1500,
      });
    }
  };

  const updateQuantityToCart = (
    payload: { stockId: string; quantity: number },
    stock?: any
  ) => {
    if (isAuthenticated) {
      addMutation.mutate(payload);
    } else {
      if (!stock) {
        console.error("Stock data is required for local cart");
        return;
      }
      dispatch(
        updateItemQuantity({
          stockId: payload.stockId,
          quantity: payload.quantity,
          stockName: stock.name,
          stockPrice: stock.price,
          currency: stock.currency,
          stock: {
            id: stock.id,
            name: stock.name,
            images: stock.images,
            quantity: stock.quantity,
            weight: stock.weight,
            price: stock.price,
            currency: stock.currency,
            description: stock.description,
          },
        })
      );
      toaster.create({
        title: "Item added to cart",
        type: "success",
        duration: 1500,
      });
    }
  };

  const removeFromCart = (payload: { stockId: string; quantity: number }) => {
    if (isAuthenticated) {
      removeMutation.mutate(payload);
    } else {
      dispatch(removeItem(payload));
    }
  };

  const increaseQuantity = (
    payload: { stockId: string; quantity: number },
    stock?: any
  ) => {
    if (isAuthenticated) {
      increaseMutation.mutate(payload);
    } else {
      addToCart(
        { stockId: payload.stockId, quantity: payload.quantity },
        stock
      );
    }
  };

  const decreaseQuantity = (payload: { stockId: string; quantity: number }) => {
    if (isAuthenticated) {
      decreaseMutation.mutate(payload);
    } else {
      removeFromCart(payload);
    }
  };

  const clearCartHandler = () => {
    if (isAuthenticated) {
      clearMutation.mutate();
    } else {
      dispatch(clearCart());
      toaster.create({
        title: "Cart cleared",
        type: "success",
      });
    }
  };

  return {
    cart: items,
    items,
    totalItems: isAuthenticated
      ? cartQuery.data?.data?.pagination?.total || 0
      : localCartItems.length,
    isLoading: isAuthenticated ? cartQuery.isLoading : false,
    isAdding: addMutation.isPending,
    isRemoving: removeMutation.isPending,
    isClearing: clearMutation.isPending,
    addToCart,
    updateQuantityToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart: clearCartHandler,
    getItemQuantity,
    isInCart,
    syncLocalCartToServer,
  };
};
