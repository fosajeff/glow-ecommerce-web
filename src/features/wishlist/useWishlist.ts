// features/wishlist/useWishlist.ts
import { toaster } from "@/components/ui/toaster";
import { addWishlistFn, getWishlistsFn, removeWishlistFn } from "./wishlistApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { addItem, removeItem } from "./wishlistSlice";
import { useAuth } from "../auth/useAuth";

export const useWishlist = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const localWishlistItems = useSelector(
    (state: RootState) => state.jennysGlowWishlist.items
  );

  // Fetch wishlist from server if authenticated
  const wishlistQuery = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlistsFn,
    enabled: isAuthenticated,
  });

  // Combined items - server items when authenticated, local items when not
  const items = isAuthenticated
    ? wishlistQuery.data?.data?.data || []
    : localWishlistItems;

  const toggleWishlist = (
    payload: { productId: string; inWishlist: boolean },
    product?: any
  ) => {
    if (isAuthenticated) {
      toggleMutation.mutate({ ...payload });
    } else {
      // Handle local wishlist
      if (!product) {
        console.error("Product data is required for local wishlist");
        return;
      }

      if (payload.inWishlist) {
        dispatch(removeItem({ stockId: payload.productId }));
      } else {
        dispatch(
          addItem({
            stockId: payload.productId,
            stock: {
              id: product.id,
              name: product.name,
              images: product.images,
              quantity: product.quantity,
              weight: product.weight,
              currency: product.currency,
              price: product.price,
              description: product.description,
            },
          })
        );
      }

      // Show toast for local wishlist changes
      toaster.create({
        title: payload.inWishlist
          ? "Removed from wishlist"
          : "Added to wishlist",
        type: payload.inWishlist ? "warning" : "success",
      });
    }
  };

  // Simplified mutation that only handles server operations
  const toggleMutation = useMutation({
    mutationFn: async ({
      productId,
      inWishlist,
    }: {
      productId: string;
      inWishlist: boolean;
    }) => {
      if (inWishlist) {
        await removeWishlistFn({ stockId: productId });
      } else {
        await addWishlistFn({ stockId: productId });
      }
    },
    onMutate: async ({ productId, inWishlist }) => {
      await queryClient.cancelQueries({ queryKey: ["wishlist"] });
      const previousWishlist = queryClient.getQueryData(["wishlist"]);

      queryClient.setQueryData(["wishlist"], (old: any) => {
        if (!old?.data?.data) return old;

        const updated = inWishlist
          ? old.data.data.filter((item: any) => item.stockId !== productId)
          : [...old.data.data, { stockId: productId }];

        return {
          ...old,
          data: {
            ...old.data,
            data: updated,
          },
        };
      });

      return { previousWishlist };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousWishlist) {
        queryClient.setQueryData(["wishlist"], context.previousWishlist);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });

  // Sync local wishlist to server
  const syncLocalWishlist = async () => {
    if (!isAuthenticated || localWishlistItems.length === 0) return;

    try {
      // Get current server wishlist
      const serverWishlist = await queryClient.fetchQuery({
        queryKey: ["wishlist"],
        queryFn: getWishlistsFn,
      });

      // Create set of server wishlist stockIds
      const serverStockIds = new Set(
        serverWishlist?.data?.data?.map((item: any) => item.stockId)
      );

      // Add items that aren't already in server wishlist
      for (const localItem of localWishlistItems) {
        if (!serverStockIds.has(localItem.stockId)) {
          await addWishlistFn({ stockId: localItem.stockId });
        }
      }

      // Clear local wishlist after successful sync
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    } catch (error) {
      console.error("Failed to sync local wishlist:", error);
    }
  };

  // Helper function to check if a product is in the wishlist
  const isInWishlist = (productId: string) => {
    if (isAuthenticated) {
      return wishlistQuery.data?.data?.data?.some(
        (item: any) => item.stockId === productId
      );
    } else {
      return localWishlistItems.some((item: any) => item.stockId == productId);
    }
  };

  return {
    wishlist: items,
    isInWishlist,
    toggleWishlist: toggleWishlist,
    syncLocalWishlist,
    isLoading: isAuthenticated ? wishlistQuery.isLoading : false,
    isToggling: toggleMutation.isPending,
    totalItems: isAuthenticated
      ? wishlistQuery.data?.data?.pagination?.total || 0
      : localWishlistItems.length,
  };
};
