"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  BaseCurrency,
  CurrencyRate,
  getBaseCurrency,
  setBaseCurrency,
  convertToBase,
  formatCurrency,
  fetchUsdRate as fetchUsdRateFromAPI,
} from "../utils/currency";

interface CurrencyContextType {
  baseCurrency: BaseCurrency;
  usdRate: number | null;
  setBaseCurrency: (currency: BaseCurrency) => void;
  convertPrice: (amountInNGN: number) => number;
  formatPrice: (amountInNGN: number) => string;
  isLoading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined
);

interface CurrencyProviderProps {
  children: ReactNode;
}

export const CurrencyProvider: React.FC<CurrencyProviderProps> = ({
  children,
}) => {
  const [baseCurrency, setBaseCurrencyState] = useState<BaseCurrency>("NGN");
  const [usdRate, setUsdRate] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch USD rate from API
  const fetchUsdRate = async () => {
    try {
      const rate = await fetchUsdRateFromAPI();
      setUsdRate(rate);
    } catch (error) {
      console.error("Failed to fetch USD rate:", error);
      // Fallback to default rate
      setUsdRate(1600);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Initialize currency from localStorage
    const savedCurrency = getBaseCurrency();
    setBaseCurrencyState(savedCurrency);

    // Always fetch USD rate for conversion capabilities
    fetchUsdRate();
  }, []);

  const handleSetBaseCurrency = (currency: BaseCurrency) => {
    setBaseCurrency(currency);
    setBaseCurrencyState(currency);

    if (currency === "USD" && !usdRate) {
      setIsLoading(true);
      fetchUsdRate();
    }
  };

  const convertPrice = (amountInNGN: number): number => {
    if (baseCurrency === "NGN") {
      return amountInNGN;
    }

    // Use fallback rate if USD rate not loaded yet
    const rate = usdRate || 1600;
    return convertToBase(amountInNGN, rate, baseCurrency);
  };

  const formatPrice = (amountInNGN: number): string => {
    const convertedAmount = convertPrice(amountInNGN);
    if (baseCurrency === "USD") {
      console.log(
        `formatPrice: NGN ${amountInNGN} -> USD ${convertedAmount} (rate: ${usdRate})`
      );
    }
    return formatCurrency(convertedAmount, baseCurrency);
  };

  const value: CurrencyContextType = {
    baseCurrency,
    usdRate,
    setBaseCurrency: handleSetBaseCurrency,
    convertPrice,
    formatPrice,
    isLoading,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};
