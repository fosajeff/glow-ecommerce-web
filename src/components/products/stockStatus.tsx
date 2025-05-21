import { Text, TextProps } from "@chakra-ui/react";
import React from "react";

type StockStatusProps = TextProps & {
  status: "AVAILABLE" | "OUT_OF_STOCK" | "LOW_STOCK" | string;
};

const StockStatus: React.FC<StockStatusProps> = ({ status, ...props }) => {
  // Determine color and text based on status
  const getStatusConfig = () => {
    switch (status) {
      case "AVAILABLE":
        return { color: "#31A115", text: "In stock" };
      case "LOW_STOCK":
        return { color: "#FFB800", text: "Low stock" };
      case "OUT_OF_STOCK":
        return { color: "#EE3B3B", text: "Out of stock" };
      default:
        return { color: "#575757", text: status || "Unknown" };
    }
  };

  const { color, text } = getStatusConfig();

  return (
    <Text
      fontWeight={600}
      color={color}
      textTransform={"uppercase"}
      fontSize={"12px"}
      {...props}
    >
      {text}
    </Text>
  );
};

export default StockStatus;
