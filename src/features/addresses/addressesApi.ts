import API from "@/utils/axios";
import {
  ICustomerAddress,
  DataResponse,
  GenericResponse,
  IAddressPayload,
} from "@/utils/types";

export const getAddressesFn = async () => {
  const response = await API.get<
    GenericResponse<DataResponse<ICustomerAddress[]>>
  >(`/customers/shipping-addresses`);
  return response.data;
};

export const createAddressFn = async (payload: IAddressPayload) => {
  const response = await API.post<GenericResponse<any>>(
    `/customers/shipping-addresses`,
    payload
  );
  return response.data;
};

export const updateAddressFn = async (payload: { id: string }) => {
  const response = await API.patch<GenericResponse<any>>(
    `/customers/shipping-addresses/${payload.id}`
  );
  return response.data;
};

export const deleteAddressFn = async (payload: { id: string }) => {
  const response = await API.delete<GenericResponse<any>>(
    `/customers/shipping-addresses/${payload.id}`
  );
  return response.data;
};
