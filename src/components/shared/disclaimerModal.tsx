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

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
  isProcessing?: boolean;
}

const DisclaimerModal = ({
  isOpen,
  onClose,
  onAgree,
  isProcessing = false,
}: DisclaimerModalProps) => {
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
            maxHeight={{ base: "90vh", md: "85vh" }}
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
                Disclaimer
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
                  <DisclaimerContent title="Refund Policy">
                    <Text color={"black"}>
                      All sales are final. Due to sanitary concerns, we do not
                      offer exchanges either.
                    </Text>
                  </DisclaimerContent>

                  <DisclaimerContent title="DELIVERY NOTICE">
                    <Text color={"black"}>
                      Your package will be delivered within a month. This is a
                      worst-case scenario as orders can come earlier than this.
                    </Text>
                  </DisclaimerContent>

                  <DisclaimerContent title="DISCLAIMER">
                    <Text color={"black"}>
                      Thank you for choosing Jenny's Glow Skincare. We sell
                      organic skincare products that are made with
                      all-natural/organic ingredients, which have been tested
                      and approved by NAFDAC (National Agency for Food and Drug
                      Administration and Control) in Nigeria. It is always
                      advisable to get a skin recommendation before purchasing
                      any new skincare products to ensure that you get good
                      results. It is also very important to know whether or not
                      you have sensitive skin.
                    </Text>
                  </DisclaimerContent>

                  <DisclaimerContent title="WARNING">
                    <Text color={"black"}>
                      For External use only, if irritation occurs stop using
                      immediately.Store in a cool and dry place away from
                      sunlight. If you are uncertain about possible skin
                      sensitivity, please do a patch test before use or consult
                      with your healthcare professional. If you experience
                      sensitivity or allergic reaction, please discontinue use
                      and seek medical attention. Jenny's Glow makes no claim to
                      cure or prevent any disease or medical problem and is not
                      intended to substitute any other therapy or medical
                      advice. Do not disregard medical advice or delay seeking
                      medical advice because of information that you've seen on
                      the Jenny's Glow website or social media platforms.
                    </Text>
                    <Text color={"black"} mt={3}>
                      From time to time, Jenny's Glow will advertise
                      testimonials from our customers for illustration purposes
                      only. These testimonials photos/videos are from real
                      customers showing the results they achieved by using our
                      skincare products. They are not intended to guarantee that
                      current or future customers will achieve the same results.
                      Results will vary especially because each individual's
                      skin type is different. As you purchase products, you
                      fully agree that there is no guarantee as to the specific
                      outcome or results that you can achieve from these
                      products. You agree to absolve us from any liability or
                      loss to you or any other person that may occur from the
                      use of the products that you purchase and receive from
                      this skincare brand.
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

export default DisclaimerModal;
