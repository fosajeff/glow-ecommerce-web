import { Tag } from "@chakra-ui/react";

type Props = {
  value: string;
};

const CustomTag = ({ value }: Props) => {
  const getColorPalette = () => {
    if (value === "COMPLETED") return "green";
    if (value === "CANCELLED") return "red";
    if (value === "PENDING") return "blue";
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
      <Tag.Label textTransform="lowercase">{value}</Tag.Label>
    </Tag.Root>
  );
};

export default CustomTag;
