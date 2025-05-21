import {
  Stack,
  Link,
  Box,
  Collapsible,
  Button,
  Heading,
  Text,
} from "@chakra-ui/react";
import { usePathname } from "next/navigation";
import React from "react";

type Props = {};

const AccountMenu = (props: Props) => {
  const pathname = usePathname();

  const mobileMenuLinks = [
    { value: "/account", title: "My Account" },
    { value: "/addresses", title: "Addresses" },
    { value: "/wishlist", title: "Wishlist" },
    {
      title: "My Orders",
      value: "/orders",
      //   submenuItems: [
      //     { value: "/track-order", title: "Track Order" },
      //     { value: "/how-to-order", title: "How to Order" },
      //   ],
    },
  ];
  return (
    <Stack
      borderRadius={"3xl"}
      border={"0.5px solid #1E1E1E4D"}
      px={4}
      py={{ base: 4, sm: 12 }}
      minWidth={{ base: "full", sm: "full", md: "300px" }}
      spaceY={0}
      gap={0}
    >
      <Text
        fontSize={{ base: "20px", sm: "24px" }}
        color={"#3E3E3E"}
        fontFamily={"var(--font-dm-serif-display)"}
        mb={5}
      >
        @Bimbobae23
      </Text>
      {mobileMenuLinks.map((mobileMenu, index) => {
        const isActiveItem = mobileMenu.value === pathname;

        return (
          //   <Box key={index}>
          //     {mobileMenu.submenu ? (
          //       <Collapsible.Root>
          //         <Collapsible.Trigger asChild>
          //           <Button
          //             variant="plain"
          //             width="100%"
          //             height={"30px"}
          //             px={2}
          //             justifyContent="space-between"
          //             fontSize={"14px"}
          //             fontWeight={500}
          //             color={"#575757"}
          //             _hover={{ bgColor: "gray.100" }}
          //             borderLeft={isActiveItem ? "2px solid #3A6E3D" : "none"}
          //             bg={isActiveItem ? "secondary" : "none"}
          //           >
          //             {mobileMenu.title}
          //           </Button>
          //         </Collapsible.Trigger>
          //         <Collapsible.Content>
          //           {mobileMenu.submenuItems.map((item, subIndex) => {
          //             const isActiveSubItem = item.value === pathname;
          //             return (
          //               <Box key={subIndex}>
          //                 <Link
          //                   href={item.value}
          //                   style={{
          //                     textDecoration: "none",
          //                     // border: "none",
          //                   }}
          //                   focusRing={"none"}
          //                   pl="6"
          //                   height={"30px"}
          //                   _hover={{ bgColor: "gray.100" }}
          //                   variant="plain"
          //                   textAlign={"start"}
          //                   justifyContent={"flex-start"}
          //                   width="100%"
          //                   fontSize={"14px"}
          //                   fontWeight={500}
          //                   color={isActiveSubItem ? "primary" : "#575757"}
          //                   borderLeft={
          //                     isActiveSubItem ? "2px solid #3A6E3D" : "none"
          //                   }
          //                   bg={isActiveItem ? "secondary" : "none"}
          //                 >
          //                   {item.title}
          //                 </Link>
          //               </Box>
          //             );
          //           })}
          //         </Collapsible.Content>
          //       </Collapsible.Root>
          //     ) : (
          //       <Link
          //         href={mobileMenu.value}
          //         style={{
          //           textDecoration: "none",
          //           // border: "none",
          //         }}
          //         focusRing={"none"}
          //         variant="plain"
          //         width="100%"
          //         height={"30px"}
          //         px={2}
          //         justifyContent={"flex-start"}
          //         fontSize={"14px"}
          //         fontWeight={500}
          //         borderRadius={"none"}
          //         color={"#575757"}
          //         borderLeft={isActiveItem ? "2px solid #3A6E3D" : "none"}
          //         bg={isActiveItem ? "secondary" : "none"}
          //         _hover={{ bgColor: "gray.100" }}
          //       >
          //         {mobileMenu.title}
          //       </Link>
          //     )}
          //   </Box>

          <Link
            key={index}
            href={mobileMenu.value}
            style={{
              textDecoration: "none",
              // border: "none",
            }}
            focusRing={"none"}
            variant="plain"
            width="100%"
            height={"30px"}
            px={2}
            justifyContent={"flex-start"}
            fontSize={"14px"}
            fontWeight={500}
            borderRadius={"none"}
            color={"#575757"}
            borderLeft={isActiveItem ? "2px solid #3A6E3D" : "none"}
            bg={isActiveItem ? "secondary" : "none"}
            _hover={{ bgColor: "gray.100" }}
          >
            {mobileMenu.title}
          </Link>
        );
      })}

      <Button
        width={"fit-content"}
        p={2}
        variant={"plain"}
        fontSize={"14px"}
        color={"#EE3B3B"}
      >
        Logout
      </Button>
    </Stack>
  );
};

export default AccountMenu;
