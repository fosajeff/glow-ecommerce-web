import API from "@/utils/axios";
import { createHash } from "crypto";

import {
  IContactUsPayload,
  GenericResponse,
  ICountriesResponse,
} from "@/utils/types";

export const contactUsFn = async (payload: IContactUsPayload) => {
  const response = await API.post<GenericResponse<any>>(`/contact-us`, payload);
  return response.data;
};

export const getCountriesFn = async () => {
  const response = await API.get<ICountriesResponse>(`/countries`);
  return response.data;
};

export const subscribeNewsletterFn = async (payload: { email: string }) => {
  const response = await API.post<GenericResponse<any>>(
    `/newsletters/subscribe`,
    payload
  );
  return response.data;
};

export const unSubscribeNewsletterFn = async (payload: { email: string }) => {
  const response = await API.post<GenericResponse<any>>(
    `/newsletters/unsubscribe`,
    payload
  );
  return response.data;
};

const generateSignature = (
  params: Record<string, string>,
  apiSecret: string
) => {
  // Sort parameters alphabetically
  const sortedParams = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  // Generate SHA-256 signature
  return createHash("sha256")
    .update(sortedParams + apiSecret)
    .digest("hex");
};
