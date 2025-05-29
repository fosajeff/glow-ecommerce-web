import API from "@/utils/axios";
import { IContactUsPayload, GenericResponse } from "@/utils/types";

export const contactUsFn = async (payload: IContactUsPayload) => {
  const response = await API.post<GenericResponse<any>>(`/contact-us`, payload);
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
