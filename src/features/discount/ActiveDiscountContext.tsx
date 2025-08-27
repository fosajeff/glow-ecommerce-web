"use client";

import React, { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { getActiveDiscountFn } from "./discountApi";
import { IDiscount } from "@/utils/types";

interface IActiveDiscountContext {
  activeDiscount: IDiscount | null;
  getDiscountProductPrice: (price: number) => number;
}

export const ActiveDiscountContext =
  createContext<IActiveDiscountContext | null>(null);

export const ActiveDiscountProvider: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  const query = useQuery({
    queryKey: ["activeDiscount"],
    queryFn: getActiveDiscountFn,
    staleTime: 1 * 60 * 1000,
  });
  const activeDiscounts: IDiscount[] =
    (query?.data as { data?: IDiscount[] })?.data || [];
  let activeDiscount: IDiscount | null = null;

  if (query.isLoading) {
    activeDiscount = null;
  } else if (query.isError) {
    console.error("Error loading discount:", query.error);
    activeDiscount = null;
  } else {
    activeDiscount = activeDiscounts.length > 0 ? activeDiscounts[0] : null;
  }

  // Memoize getDiscountProductPrice for performance
  const getDiscountProductPrice = React.useCallback(
    (price: number) => {
      if (!activeDiscount) return price;
      return price - (price * activeDiscount.percentage) / 100;
    },
    [activeDiscount]
  );

  // Memoize context value to avoid unnecessary re-renders
  const contextValue = React.useMemo(
    () => ({ activeDiscount, getDiscountProductPrice }),
    [activeDiscount, getDiscountProductPrice]
  );

  return (
    <ActiveDiscountContext.Provider value={contextValue}>
      {children}
    </ActiveDiscountContext.Provider>
  );
};
