import API from "@/utils/axios";
import { IOrderResponse, IProductQueryParams } from "@/utils/types";

export const getMyOrdersFn = async (params: IProductQueryParams) => {
  const searchParams = new URLSearchParams();

  if (params.page) searchParams.append("page", params.page.toString());
  if (params.limit) searchParams.append("limit", params.limit.toString());
  if (params.stockName)
    searchParams.append("stockName", params.stockName.toString());
  if (params.orderNumber)
    searchParams.append("orderNumber", params.orderNumber.toString());
  if (params.shippingStatus)
    searchParams.append("shippingStatus", params.shippingStatus.toString());
  if (params.paymentStatus)
    searchParams.append("paymentStatus", params.paymentStatus.toString());

  const response = await API.get<IOrderResponse>(
    `/sales/my-orders?${searchParams.toString()}`
  );
  return response.data;
};

export const verifyPayment = async (payload: { reference: string }) => {
  const response = await API.post<any>(`/sales/verify-payment`, payload);
  return response.data;
};
