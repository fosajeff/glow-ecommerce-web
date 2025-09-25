"use client";

import React, { useEffect, useState } from "react";
import { useCurrency } from "../providers/CurrencyProvider";

interface StoreLocationModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

const StoreLocationModal: React.FC<StoreLocationModalProps> = ({
  isOpen: controlledIsOpen,
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { baseCurrency, setBaseCurrency } = useCurrency();

  useEffect(() => {
    // Use controlled state from parent if provided
    if (controlledIsOpen !== undefined) {
      setIsOpen(controlledIsOpen);
    }
  }, [controlledIsOpen]);

  const handleSelectNigeria = () => {
    setBaseCurrency("NGN");
    setIsOpen(false);
    onClose();
  };

  const handleSelectInternational = () => {
    setBaseCurrency("USD");
    setIsOpen(false);
    onClose();
  };

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-xl">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
          aria-label="Close"
        >
          ×
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Choose Your Store Location
          </h2>
          <p className="text-gray-600">
            Select your preferred shopping location to see prices in your local
            currency
          </p>
        </div>

        {/* Options */}
        <div className="space-y-4">
          {/* Nigeria Option */}
          <button
            onClick={handleSelectNigeria}
            className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-200 text-left group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-green-700">
                  Shop from Nigeria
                </h3>
                <p className="text-sm text-gray-600">
                  Prices in Nigerian Naira (₦)
                </p>
              </div>
              <div className="text-2xl">🇳🇬</div>
            </div>
          </button>

          {/* International Option */}
          <button
            onClick={handleSelectInternational}
            className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-left group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-700">
                  Shop Internationally
                </h3>
                <p className="text-sm text-gray-600">
                  Prices in US Dollars ($)
                </p>
              </div>
              <div className="text-2xl">🌍</div>
            </div>
          </button>
        </div>

        {/* Footer note */}
        <p className="text-xs text-gray-500 text-center mt-6">
          You can change this preference anytime from the site header
        </p>
      </div>
    </div>
  );
};

export default StoreLocationModal;
