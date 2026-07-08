"use client";

import { CloseButton, Dialog, HStack, Image, Portal } from "@chakra-ui/react";
import { ReactNode } from "react";

interface DialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onExitComplete?: () => void;
  trigger?: ReactNode;
  footer?: ReactNode;
  title?: string;
  children: ReactNode;
  closeOnInteractOutside?: boolean;
  showCloseButton?: boolean;
  type?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  scrollBehavior?: "inside" | "outside";
  placement?: "top" | "bottom" | "center";
}

export const CustomDialog = ({
  isOpen,
  onOpenChange,
  trigger,
  footer,
  title = "Dialog Title",
  children,
  scrollBehavior = "outside",
  placement = "top",
  size = "md",
  onExitComplete,
  closeOnInteractOutside,
  showCloseButton = false,
}: DialogProps) => {
  return (
    <>
      {trigger && <div onClick={() => onOpenChange(true)}>{trigger}</div>}

      <Dialog.Root
        size={size}
        lazyMount
        scrollBehavior={scrollBehavior}
        open={isOpen}
        onOpenChange={(e) => onOpenChange(e.open)}
        placement={placement}
        onExitComplete={onExitComplete}
        closeOnInteractOutside={closeOnInteractOutside}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content borderRadius={"3xl"}>
              {showCloseButton && (
                <Dialog.CloseTrigger asChild>
                  <CloseButton
                    size="sm"
                    position="absolute"
                    top={4}
                    right={4}
                    zIndex={1}
                  />
                </Dialog.CloseTrigger>
              )}
              <Dialog.Header
                p={0}
                width={"full"}
                overflow={"hidden"}
                borderTopLeftRadius={"3xl"}
                borderTopRightRadius={"3xl"}
                minHeight={{ base: "full", sm: "75px" }}
              >
                <HStack
                  p={4}
                  width={"full"}
                  bg={"secondary"}
                  height={"full"}
                  align={"center"}
                  justify={"center"}
                >
                  <Image
                    src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/1.svg"
                    alt="leaf"
                    width={{ base: "22px", sm: "30px" }}
                    height={{ base: "22px", sm: "32px" }}
                  />
                  <Dialog.Title
                    fontSize={{ base: "20px", sm: "24px", md: "24px" }}
                    fontWeight={400}
                    fontFamily={"var(--font-dm-serif-display)"}
                    color={"#3E3E3E"}
                  >
                    {title}
                  </Dialog.Title>
                  <Image
                    src="https://jennys-glow-bucket.s3.eu-west-1.amazonaws.com/prod/website/2.svg"
                    alt="leaf"
                    width={{ base: "22px", sm: "30px" }}
                    height={{ base: "22px", sm: "32px" }}
                  />
                </HStack>
              </Dialog.Header>
              <Dialog.Body py={6} px={{ base: 3, sm: 6 }}>
                {children}
              </Dialog.Body>

              {footer && (
                <Dialog.Footer
                  justifyContent={"center"}
                  borderTop={"1px solid #5757574D"}
                  width={"full"}
                  py={6}
                  px={{ base: 3, sm: 6 }}
                >
                  {footer}
                </Dialog.Footer>
              )}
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
  placement = "top",
}: DialogProps) => {
  return (
    <Dialog.Root
      size={size}
      lazyMount
      scrollBehavior="outside"
      open={isOpen}
      onOpenChange={(e) => onOpenChange(e.open)}
      closeOnInteractOutside={closeOnInteractOutside}
      placement={placement}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content borderRadius={"3xl"}>
            <Dialog.Header
              p={0}
              width={"full"}
              overflow={"hidden"}
              borderTopLeftRadius={"3xl"}
              borderTopRightRadius={"3xl"}
              minHeight={{ base: "full", sm: "75px" }}
            >
              <HStack
                p={4}
                width={"full"}
                height={"full"}
                align={"center"}
                justify={"center"}
              >
                <Dialog.Title
                  fontSize={{ base: "20px", sm: "24px", md: "24px" }}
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
                ) : type === "congrats" ? (
                  <Image
                    src="/done.gif"
                    alt="done"
                    width="155px"
                    height={"150px"}
                  />
                ) : type === "loading" ? (
                  <Image
                    src="/congrats.gif"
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
