import API from "@/utils/axios";
import { IReviewResponse } from "@/utils/types";

export const getStockReviewsFn = async (params: { stockId: string }) => {
  const response = await API.get<IReviewResponse>(
    `/reviews/stocks/${params.stockId}`
  );
  return response.data;
};

export const postReviewFn = async (payload: {
  review: string;
  rating: number;
  stockId: string;
  images: string[];
}) => {
  const response = await API.post<any>(`/reviews`, payload);
  return response.data;
};
