import "axios";

declare module "axios" {
  export interface AxiosRequestConfig {
    skipAuth?: boolean;
  }
}
import API from "@/utils/axios";
import { GenericResponse, IDeliveryOptionsResponse } from "@/utils/types";

export const getCartsFn = async (filters?: {
  page?: number;
  limit?: number;
}) => {
  const response = await API.get<GenericResponse<any>>(
    `/carts?page=${filters?.page || 1}&limit=${filters?.limit || 20}`,
    {
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    },
  );
  return response.data;
};

export const addToCartFn = async (payload: {
  stockId: string;
  quantity: number;
}) => {
  const response = await API.post<GenericResponse<any>>(
    `/carts/add-stock`,
    payload,
  );
  return response.data;
};

export const removeFromCartFn = async (payload: {
  stockId: string;
  quantity: number;
}) => {
  const response = await API.patch<GenericResponse<any>>(
    `/carts/remove-stock`,
    payload,
  );
  return response.data;
};

export const clearCartFn = async () => {
  const response = await API.patch<GenericResponse<any>>(`/carts/clear-cart`);
  return response.data;
};

export const getDeliveryOptionsFn = async (state: string, country: string) => {
  const response = await API.get<IDeliveryOptionsResponse>(
    `/sales/delivery-options?state=${state}&country=${country}`,
  );

  return response.data;
};

export const getGuestDeliveryOptionsFn = async (
  state: string,
  country: string,
  cartItems: Array<{ stock_id: string; quantity: number }>,
) => {
  const response = await API.post<IDeliveryOptionsResponse>(
    `/sales/guest-delivery-options`,
    {
      state,
      country,
      cartItems: cartItems.map((item) => ({
        stockId: item.stock_id,
        quantity: item.quantity,
      })),
    },
    { skipAuth: true },
  );

  return response.data;
};

export const webOrderSaleFn = async (payload: {
  shippingAddressId: string;
  deliveryType: string;
  paymentMethod: "PAYSTACK" | "DIRECT_TRANSFER";
  receiptUrl?: string;
}) => {
  const response = await API.post<GenericResponse<any>>(
    `/sales/web-order`,
    { ...payload, source: "WEBSITE" },
  );
  return response.data;
};

// Fetch backend-driven cart totals (subtotal, discount, vat, total)
export const getCartRecalculateFn = async () => {
  const response = await API.get<GenericResponse<any>>("/carts/recalculate");
  return response.data;
};

// Fetch guest cart totals based on cart items
export const getGuestCartRecalculateFn = async (
  cartItems: Array<{ stock_id: string; quantity: number }>,
): Promise<GenericResponse<any> & { stockError?: string }> => {
  try {
    const response = await API.post<GenericResponse<any>>(
      "/carts/recalculate-guest",
      { cartItems },
      { skipAuth: true },
    );
    return response.data;
  } catch (error: any) {
    if (error?.response?.status === 400) {
      // Return stock error as data so TanStack Query treats it as a success
      return {
        success: false,
        status: "error",
        message: error.response.data?.message,
        stockError: error.response.data?.message,
        data: null,
      };
    }
    throw error;
  }
};
