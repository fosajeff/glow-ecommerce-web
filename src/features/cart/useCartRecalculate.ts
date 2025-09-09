import { useQuery } from "@tanstack/react-query";
import { getCartRecalculateFn } from "./cartApi";

export const useCartRecalculate = () => {
  return useQuery({
    queryKey: ["cart", "recalculate"],
    queryFn: getCartRecalculateFn,
    refetchOnWindowFocus: false,
  });
};
