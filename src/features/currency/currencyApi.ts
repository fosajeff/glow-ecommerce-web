import API from "@/utils/axios";
import { GenericResponse } from "@/utils/types";

export interface CurrencyRate {
  id: string;
  code: string;
  rateToNgn: number;
  createdAt: string;
  updatedAt: string;
}

export interface CurrencyRateResponse extends GenericResponse<CurrencyRate> {}

export const getCurrencyRateFn = async (code: string) => {
  const response = await API.get<CurrencyRateResponse>(
    `/currency-rates/${code}`,
    { skipAuth: true }
  );
  return response.data;
};

export const getAllCurrencyRatesFn = async () => {
  const response = await API.get<GenericResponse<CurrencyRate[]>>(
    `/currency-rates`,
    { skipAuth: true }
  );
  return response.data;
};
