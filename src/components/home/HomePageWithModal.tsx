"use client";

import React, { useState, useEffect } from "react";
import StoreLocationModal from "../StoreLocationModal";

interface HomePageWithModalProps {
  children: React.ReactNode;
}

const HomePageWithModal: React.FC<HomePageWithModalProps> = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Check if user has visited before and has currency preference
    const hasVisited = localStorage.getItem("JG_HAS_VISITED");
    const hasCurrencyPreference = localStorage.getItem("JG_BASE_CURRENCY");

    if (!hasVisited && !hasCurrencyPreference) {
      setIsModalOpen(true);
    }
  }, []);

  const handleModalClose = () => {
    setIsModalOpen(false);
    // Mark as visited when modal is closed
    localStorage.setItem("JG_HAS_VISITED", "true");
  };

  return (
    <>
      {children}
      <StoreLocationModal isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
};

export default HomePageWithModal;
