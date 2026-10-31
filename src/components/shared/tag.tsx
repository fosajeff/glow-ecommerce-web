import { Tag } from "@chakra-ui/react";

type Props = {
  value: string;
};

const AWAITING_CONFIRMATION = "Awaiting confirmation";

// What to show for an order: a cancelled order or a bank transfer awaiting confirmation keeps a
// PENDING shippingStatus, so its payment status decides the label
export const getOrderTagValue = (
  order?: { status?: string; shippingStatus?: string } | null,
) => {
  if (order?.status === "CANCELLED") return "CANCELLED";
  if (order?.status === "BOOKED") return AWAITING_CONFIRMATION;
  return order?.shippingStatus as string;
};

const CustomTag = ({ value }: Props) => {
  const getColorPalette = () => {
    if (value === "DELIVERED") return "green";
    if (value === "SHIPPED") return "blue";
    if (value === "PENDING" || value === AWAITING_CONFIRMATION) return "orange";
    if (value === "CANCELLED") return "red";
    return "gray";
  };

  //   const getBgColor = () => {
  //     if (
  //       value == "Available" ||
  //       value == "certified" ||
  //       value == "Accepted" ||
  //       value == "Approved"
  //     )
  //       return "#CCFBF1";
  //     if (
  //       value == "Low in Stock" ||
  //       value == "uncertified" ||
  //       value == "Rejected"
  //     )
  //       return "#FEE2E2";
  //     return "#9FA2A3";
  //   };

  //   const getTextColor = () => {
  //     if (
  //       value == "Available" ||
  //       value == "certified" ||
  //       value == "Accepted" ||
  //       value == "Approved"
  //     )
  //       return "#115E59";
  //     if (
  //       value == "Low in Stock" ||
  //       value == "uncertified" ||
  //       value == "Rejected"
  //     )
  //       return "#991B1B";
  //     return "#181D27";
  //   };

  return (
    <Tag.Root
      width="fit-content"
      size={"lg"}
      borderRadius="3xl"
      colorPalette={getColorPalette()}
      px={3}
      py={1}
    >
      <Tag.Label textTransform="capitalize">{value}</Tag.Label>
    </Tag.Root>
  );
};

export default CustomTag;
