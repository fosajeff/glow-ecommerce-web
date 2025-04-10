"use client";

import { Dialog, HStack, Image, Portal } from "@chakra-ui/react";
import { ReactNode } from "react";

interface DialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  trigger?: ReactNode;
  footer?: ReactNode;
  title?: string;
  children: ReactNode;
  closeOnInteractOutside?: boolean;
  type?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

export const CustomDialog = ({
  isOpen,
  onOpenChange,
  trigger,
  footer,
  title = "Dialog Title",
  children,
  size = "md",
}: DialogProps) => {
  return (
    <>
      {trigger && <div onClick={() => onOpenChange(true)}>{trigger}</div>}

      <Dialog.Root
        size={size}
        lazyMount
        scrollBehavior="inside"
        open={isOpen}
        onOpenChange={(e) => onOpenChange(e.open)}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content borderRadius={"3xl"}>
              <Dialog.Header
                p={0}
                overflow={"hidden"}
                borderTopLeftRadius={"3xl"}
                borderTopRightRadius={"3xl"}
                minHeight={"75px"}
                // mb={4}
              >
                <HStack
                  p={4}
                  bg={"secondary"}
                  height={"full"}
                  align={"center"}
                  justify={"center"}
                >
                  <Image
                    src="/1.svg"
                    alt="leaf"
                    width={"30px"}
                    height={"32px"}
                  />
                  <Dialog.Title
                    fontSize={{ base: "24px", sm: "24px", md: "24px" }}
                    fontWeight={400}
                    fontFamily={"var(--font-dm-serif-display)"}
                    color={"#3E3E3E"}
                  >
                    {title}
                  </Dialog.Title>
                  <Image
                    src="/2.svg"
                    alt="leaf"
                    width={"30px"}
                    height={"32px"}
                  />
                </HStack>
              </Dialog.Header>
              <Dialog.Body>{children}</Dialog.Body>

              {footer && (
                <Dialog.Footer
                  justifyContent={"center"}
                  borderTop={"1px solid #5757574D"}
                  width={"full"}
                  py={6}
                >
                  {footer}
                </Dialog.Footer>
              )}

              {/* <Dialog.CloseTrigger
                asChild
                width={"fit-content"}
                position={"absolute"}
                top={4}
                right={4}
              >
                <CloseButton size="sm" onClick={handleCancel} />
              </Dialog.CloseTrigger> */}
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </>
  );
};

export const MessageDialog = ({
  isOpen,
  onOpenChange,
  title = "Dialog Title",
  children,
  size = "md",
  type = "success",
  closeOnInteractOutside = true,
}: DialogProps) => {
  return (
    <Dialog.Root
      size={size}
      lazyMount
      scrollBehavior="outside"
      open={isOpen}
      onOpenChange={(e) => onOpenChange(e.open)}
      closeOnInteractOutside={closeOnInteractOutside}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content borderRadius={"3xl"}>
            <Dialog.Header
              p={0}
              overflow={"hidden"}
              borderTopLeftRadius={"3xl"}
              borderTopRightRadius={"3xl"}
              minHeight={"75px"}
            >
              <HStack p={4} height={"full"} align={"center"} justify={"center"}>
                <Dialog.Title
                  fontSize={{ base: "24px", sm: "24px", md: "24px" }}
                  fontWeight={400}
                  fontFamily={"var(--font-dm-serif-display)"}
                  color={"#3E3E3E"}
                >
                  {title}
                </Dialog.Title>
              </HStack>
            </Dialog.Header>
            <Dialog.Body>
              <HStack justify={"center"}>
                {type === "success" ? (
                  <Image
                    src="/done.gif"
                    alt="done"
                    width="155px"
                    height={"150px"}
                  />
                ) : type === "error" ? (
                  <Image
                    src="/failed.gif"
                    alt="done"
                    width="155px"
                    height={"150px"}
                  />
                ) : null}
              </HStack>
              {children}
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
