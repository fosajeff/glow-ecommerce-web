import API from "@/utils/axios";
import { IOrderResponse, IProductQueryParams } from "@/utils/types";
import axios from "axios";

// Create a public API instance without authentication headers
const PublicAPI = axios.create({
  baseURL: process.env.NEXT_PUBLIC_JENNYS_GLOW_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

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

// Public order tracking function - no authentication required
export const trackOrderFn = async (params: IProductQueryParams) => {
  const searchParams = new URLSearchParams();

  if (params.page) searchParams.append("page", params.page.toString());
  if (params.limit) searchParams.append("limit", params.limit.toString());
  if (params.stockName)
    searchParams.append("stockName", params.stockName.toString());
  if (params.reference)
    searchParams.append("reference", params.reference.toString());
  if (params.shippingStatus)
    searchParams.append("shippingStatus", params.shippingStatus.toString());
  if (params.paymentStatus)
    searchParams.append("paymentStatus", params.paymentStatus.toString());
  if (params.trackingNumber)
    searchParams.append("trackingNumber", params.trackingNumber.toString());

  const response = await PublicAPI.get<IOrderResponse>(
    `/sales/my-orders/track?${searchParams.toString()}`
  );
  return response.data;
};

// Add a (replacement) receipt to your own bank transfer order while it awaits confirmation
export const addCustomerReceiptFn = async (
  orderId: string,
  receiptUrl: string,
) => {
  const response = await API.post<any>(`/sales/my-orders/${orderId}/receipt`, {
    receiptUrl,
  });
  return response.data;
};

export const verifyPayment = async (payload: { reference: string }) => {
  const response = await API.post<any>(`/sales/verify-payment`, payload);
  return response.data;
};
