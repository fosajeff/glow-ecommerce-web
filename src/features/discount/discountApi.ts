import API from "@/utils/axios";
import { IDiscountResponse } from "@/utils/types";

export const getActiveDiscountFn = async () => {
  const response = await API.get<IDiscountResponse>(
    "/discounts/active/storefront",
    {
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    }
  );
  return response.data;
};
