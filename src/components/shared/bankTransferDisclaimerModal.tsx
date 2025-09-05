"use client";

import {
  Button,
  Dialog,
  Separator,
  Stack,
  Text,
  Box,
  Portal,
} from "@chakra-ui/react";
import React from "react";
import { DisclaimerContent } from "./disclaimerContent";

interface BankTransferDisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
  isProcessing?: boolean;
}

const BankTransferDisclaimerModal = ({
  isOpen,
  onClose,
  onAgree,
  isProcessing = false,
}: BankTransferDisclaimerModalProps) => {
  const handleAgree = () => {
    onAgree();
  };

  const handleCancel = () => {
    if (!isProcessing) {
      onClose();
    }
  };

  return (
    <Portal>
      <Dialog.Root
        open={isOpen}
        onOpenChange={(details) => {
          if (!details.open && !isProcessing) {
            onClose();
          }
        }}
      >
        <Dialog.Backdrop
          bg="blackAlpha.600"
          backdropFilter="blur(4px)"
          position="fixed"
          top="0"
          left="0"
          right="0"
          bottom="0"
          zIndex="999999"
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
            maxWidth={{ base: "95vw", md: "700px" }}
            maxHeight={{ base: "70vh", md: "75vh" }}
            width="full"
            borderRadius="2xl"
            p={0}
            bg="white"
            boxShadow="2xl"
            position="relative"
            overflow="hidden"
            zIndex="1000001"
            style={{
              zIndex: 1000001,
              backgroundColor: "white",
              borderRadius: "1rem",
            }}
          >
            <Dialog.Header
              px={{ base: 4, md: 6 }}
              py={{ base: 3, md: 4 }}
              borderBottom="1px solid"
              borderColor="gray.200"
              bg="white"
              position="sticky"
              top="0"
              zIndex="1000002"
              style={{ zIndex: 1000002 }}
            >
              <Dialog.Title
                fontSize={{ base: "lg", md: "xl" }}
                fontWeight="bold"
                color="gray.800"
              >
                Bank Transfer Payment Notice
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body
              p={0}
              flex="1"
              overflow="hidden"
              display="flex"
              flexDirection="column"
            >
              <Box
                flex="1"
                overflowY="auto"
                px={{ base: 4, md: 6 }}
                py={{ base: 3, md: 4 }}
              >
                <Stack separator={<Separator />} spaceY={4}>
                  <DisclaimerContent title="PAYMENT NOTICE">
                    <Text color={"black"} fontWeight={600}>
                      This payment is not confirmed automatically and requires
                      manual confirmation by the merchant.
                    </Text>
                  </DisclaimerContent>

                  <DisclaimerContent title="DELIVERY NOTICE">
                    <Text color={"black"}>
                      Our standard delivery timeline is 7–14 working days after
                      confirmation of payment. However, during online
                      promotional sales or high-volume periods, delivery may
                      take up to 30 days. We appreciate your patience and remain
                      committed to ensuring your order arrives safely.
                    </Text>
                  </DisclaimerContent>
                </Stack>
              </Box>
            </Dialog.Body>

            <Dialog.Footer
              px={{ base: 4, md: 6 }}
              py={{ base: 3, md: 4 }}
              borderTop="1px solid"
              borderColor="gray.200"
              gap={3}
              justifyContent="flex-end"
              bg="white"
              position="sticky"
              bottom="0"
              zIndex="1000002"
              style={{ zIndex: 1000002 }}
              flexDirection={{ base: "column", sm: "row" }}
            >
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={isProcessing}
                borderColor="gray.300"
                color="gray.700"
                width={{ base: "full", sm: "auto" }}
                _hover={{
                  bg: "gray.50",
                }}
              >
                Cancel
              </Button>
              <Button
                bg="primary"
                color="white"
                onClick={handleAgree}
                loadingText="Processing..."
                loading={isProcessing}
                width={{ base: "full", sm: "auto" }}
                _hover={{
                  bg: "primary",
                  opacity: 0.9,
                }}
              >
                I Agree & Continue
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </Portal>
  );
};

export default BankTransferDisclaimerModal;
