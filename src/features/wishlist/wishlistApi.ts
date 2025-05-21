import API from "@/utils/axios";
import { GenericResponse } from "@/utils/types";

export const getWishlistsFn = async () => {
  const response = await API.get<GenericResponse<any>>(`/wishlists`);
  return response.data;
};

export const addWishlistFn = async (payload: { stockId: string }) => {
  const response = await API.post<GenericResponse<any>>(
    `/wishlists/${payload.stockId}`
  );
  return response.data;
};

export const removeWishlistFn = async (payload: { stockId: string }) => {
  const response = await API.delete<GenericResponse<any>>(
    `/wishlists/${payload.stockId}`
  );
  return response.data;
};
