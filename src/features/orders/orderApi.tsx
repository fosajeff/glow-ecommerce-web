import API from "@/utils/axios";
import { IOrderResponse, IProductQueryParams } from "@/utils/types";

export const getMyOrdersFn = async (params: IProductQueryParams) => {
  const searchParams = new URLSearchParams();

  if (params.page) searchParams.append("page", params.page.toString());
  if (params.limit) searchParams.append("limit", params.limit.toString());
  if (params.stock_name)
    searchParams.append("stock_name", params.stock_name.toString());
  if (params.order_number)
    searchParams.append("order_number", params.order_number.toString());
  if (params.shipping_status)
    searchParams.append("shipping_status", params.shipping_status.toString());

  const response = await API.get<IOrderResponse>(
    `/sales/my-orders?${searchParams.toString()}`
  );
  return response.data;
};

export const verifyPayment = async (payload: { reference: string }) => {
  const response = await API.post<any>(`/sales/verify-payment`, payload);
  return response.data;
};
