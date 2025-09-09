import { useQuery } from "@tanstack/react-query";
import { getGuestCartRecalculateFn } from "./cartApi";

export const useGuestCartRecalculate = (
  cartItems: Array<{ stock_id: string; quantity: number }>,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: ["guest-cart", "recalculate", cartItems],
    queryFn: () => getGuestCartRecalculateFn(cartItems),
    enabled: enabled && cartItems?.length > 0,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
