import { getCurrencyRateFn } from "@/features/currency/currencyApi";

const CURRENCY_STORAGE_KEY = "JG_BASE_CURRENCY";

export type BaseCurrency = "NGN" | "USD";

export interface CurrencyRate {
  id: string;
  code: string;
  rateToNgn: number;
  createdAt: string;
  updatedAt: string;
}

export const getBaseCurrency = (): BaseCurrency => {
  if (typeof window === "undefined") return "NGN";
  return (localStorage.getItem(CURRENCY_STORAGE_KEY) as BaseCurrency) || "NGN";
};

export const setBaseCurrency = (currency: BaseCurrency): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
};

export const convertToBase = (
  amountInNGN: number,
  rate: number,
  targetCurrency: BaseCurrency
): number => {
  if (targetCurrency === "NGN") {
    return amountInNGN;
  }
  // Convert NGN to USD (amount is already in main currency units)
  const usdAmount = amountInNGN / rate; // Convert naira to USD
  return Math.round(usdAmount * 100) / 100; // Round to 2 decimal places
};

export const formatCurrency = (
  amount: number,
  currency: BaseCurrency
): string => {
  // Amount is already in main currency units (Naira/USD)
  if (currency === "NGN") {
    // Format with ₦ symbol manually
    return `₦${amount.toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  } else {
    // Use USD formatter
    const formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return formatter.format(amount);
  }
};

export const getCurrencySymbol = (currency: BaseCurrency): string => {
  switch (currency) {
    case "NGN":
      return "₦";
    case "USD":
      return "$";
    default:
      return "₦";
  }
};

// Fetch USD rate from backend
export const fetchUsdRate = async (): Promise<number> => {
  try {
    const response = await getCurrencyRateFn("USD");
    return response.data?.rateToNgn || 1600;
  } catch (error) {
    console.error("Failed to fetch USD rate:", error);
    // Fallback rate
    return 1600;
  }
};
