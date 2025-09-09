import { IDiscount } from "@/utils/types";
import React from "react";

interface TopBannerProps {
  discount?: IDiscount | null;
}

const TopBanner: React.FC<TopBannerProps> = ({ discount }) => {
  if (!discount?.description) return null;
  return (
    <div className="w-full bg-yellow-100 text-yellow-900 py-2 px-4 text-center font-semibold">
      {discount.name ? <span className="mr-2">{discount.name}:</span> : null}
      {discount.description}
    </div>
  );
};

export default TopBanner;
