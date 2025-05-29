import { toaster } from "@/components/ui/toaster";
import { addWishlistFn, getWishlistsFn, removeWishlistFn } from "./wishlistApi";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const useWishlist = () => {
  const queryClient = useQueryClient();

  // Fetch wishlist (assuming it returns an array of product IDs)
  const wishlistQuery = useQuery({
    queryKey: ["wishlist"],
    queryFn: getWishlistsFn,
  });

  // Toggle wishlist (add or remove)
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
      // Show different toast messages based on action
      toaster.create({
        title: inWishlist
          ? "Item removed from wishlist"
          : "Item added to wishlist",
        type: inWishlist ? "info" : "success",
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

  // Helper function to check if a product is in the wishlist
  const isInWishlist = (productId: string) => {
    return wishlistQuery.data?.data?.data?.some(
      (item: { stockId: string }) => item.stockId === productId
    );
  };

  return {
    wishlist: wishlistQuery.data,
    isInWishlist,
    toggleWishlist: toggleMutation.mutate,
    isLoading: wishlistQuery.isLoading,
    isToggling: toggleMutation.isPending,
  };
};
