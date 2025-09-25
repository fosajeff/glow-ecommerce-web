"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  HStack,
  Text,
  VStack,
  Portal,
} from "@chakra-ui/react";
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
    // Update localStorage
    localStorage.setItem("JG_BASE_CURRENCY", "USD");

    // Reload the website to apply changes
    window.location.reload();
  };

  const handleClose = () => {
    setIsOpen(false);
    onClose();
  };

  return (
    <Portal>
      <Dialog.Root
        open={isOpen}
        onOpenChange={() => {
          // Prevent closing on backdrop click - only allow explicit close actions
        }}
      >
        <Dialog.Backdrop
          bg="blackAlpha.500"
          backdropFilter="blur(4px)"
          position="fixed"
          top="0"
          left="0"
          right="0"
          bottom="0"
          zIndex="999999"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            // Prevent backdrop click from closing modal
          }}
          style={{
            zIndex: 999999,
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />
        <Dialog.Positioner
          position="fixed"
          top="0"
          left="0"
          right="0"
          bottom="0"
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={{ base: 4, md: 8 }}
          zIndex="1000000"
          style={{
            zIndex: 1000000,
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <Dialog.Content
            maxWidth={{ base: "95vw", md: "500px" }}
            width="full"
            borderRadius="3xl"
            p={0}
            bg="white"
            boxShadow="xl"
            position="relative"
            overflow="hidden"
            zIndex="1000001"
            style={{
              zIndex: 1000001,
              backgroundColor: "white",
              borderRadius: "1.5rem",
            }}
          >
            <Dialog.Header
              px={{ base: 4, md: 6 }}
              py={{ base: 4, md: 6 }}
              textAlign="center"
              pb={2}
              bg="white"
              position="relative"
            >
              <Dialog.CloseTrigger
                position="absolute"
                top={{ base: 4, md: 4 }}
                right={{ base: 4, md: 4 }}
                bg="transparent"
                border="none"
                fontSize="xl"
                color="gray.400"
                _hover={{ color: "gray.600" }}
                cursor="pointer"
                zIndex="1000002"
                onClick={handleClose}
              />
              <VStack gap={2}>
                <Dialog.Title
                  fontSize={{ base: "xl", md: "2xl" }}
                  fontWeight="bold"
                  color="gray.900"
                >
                  Choose Your Store Location
                </Dialog.Title>
                <Text fontSize="md" color="gray.600" fontWeight="normal">
                  Select your preferred shopping location to see prices in your
                  local currency
                </Text>
              </VStack>
            </Dialog.Header>

            <Dialog.Body px={{ base: 4, md: 6 }} pb={6}>
              <VStack gap={4}>
                {/* Nigeria Option */}
                <Button
                  onClick={handleSelectNigeria}
                  variant="outline"
                  w="full"
                  h="auto"
                  p={4}
                  border="2px"
                  borderColor="gray.200"
                  borderRadius="xl"
                  _hover={{
                    borderColor: "green.500",
                    bg: "green.50",
                  }}
                  _focus={{
                    borderColor: "green.500",
                    boxShadow: "0 0 0 1px var(--chakra-colors-green-500)",
                  }}
                >
                  <HStack justify="space-between" w="full">
                    <VStack align="start" gap={1}>
                      <Text
                        fontWeight="semibold"
                        color="gray.900"
                        _groupHover={{ color: "green.700" }}
                      >
                        Shop from Nigeria
                      </Text>
                      <Text fontSize="sm" color="gray.600">
                        Prices in Nigerian Naira (₦)
                      </Text>
                    </VStack>
                    <Text fontSize="2xl">🇳🇬</Text>
                  </HStack>
                </Button>

                {/* International Option */}
                <Button
                  onClick={handleSelectInternational}
                  variant="outline"
                  w="full"
                  h="auto"
                  p={4}
                  border="2px"
                  borderColor="gray.200"
                  borderRadius="xl"
                  _hover={{
                    borderColor: "blue.500",
                    bg: "blue.50",
                  }}
                  _focus={{
                    borderColor: "blue.500",
                    boxShadow: "0 0 0 1px var(--chakra-colors-blue-500)",
                  }}
                >
                  <HStack justify="space-between" w="full">
                    <VStack align="start" gap={1}>
                      <Text
                        fontWeight="semibold"
                        color="gray.900"
                        _groupHover={{ color: "blue.700" }}
                      >
                        Shop Internationally
                      </Text>
                      <Text fontSize="sm" color="gray.600">
                        Prices in US Dollars ($)
                      </Text>
                    </VStack>
                    <Text fontSize="2xl">🌍</Text>
                  </HStack>
                </Button>
              </VStack>

              {/* Footer note */}
              <Text fontSize="xs" color="gray.500" textAlign="center" mt={6}>
                You can change this preference anytime from the site header
              </Text>
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </Portal>
  );
};

export default StoreLocationModal;
