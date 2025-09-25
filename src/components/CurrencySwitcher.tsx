"use client";

import React from "react";
import { useCurrency } from "../providers/CurrencyProvider";
import { getCurrencySymbol } from "../utils/currency";

const CurrencySwitcher: React.FC = () => {
  const { baseCurrency } = useCurrency();

  const handleCurrencyChange = (currency: "NGN" | "USD") => {
    // Update localStorage
    localStorage.setItem("JG_BASE_CURRENCY", currency);

    // Reload the website to apply changes
    window.location.reload();
  };

  // Get the toggle text based on current selection
  const getToggleText = () => {
    return baseCurrency === "NGN"
      ? "Shop outside Nigeria"
      : "Shop from Nigeria";
  };

  const getButtonText = () => {
    return baseCurrency === "NGN"
      ? "Shop Internationally"
      : "Shop from Nigeria";
  };

  const getTargetCurrency = () => {
    return baseCurrency === "NGN" ? "USD" : "NGN";
  };

  const getTargetSymbol = () => {
    return baseCurrency === "NGN" ? "$" : "₦";
  };

  return (
    <div className="relative">
      <button
        onClick={() => handleCurrencyChange(getTargetCurrency())}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors bg-white text-sm"
      >
        <span className="font-medium">{getButtonText()}</span>
        <span className="text-xs text-gray-500">
          ({getTargetSymbol()} {getTargetCurrency()})
        </span>
      </button>
    </div>
  );
};

export default CurrencySwitcher;
