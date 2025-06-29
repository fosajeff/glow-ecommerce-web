import API from "@/utils/axios";
import {
  ICustomerAddress,
  DataResponse,
  GenericResponse,
  IAddressPayload,
  IBranchesResponse,
} from "@/utils/types";

export const getAddressesFn = async () => {
  const response = await API.get<
    GenericResponse<DataResponse<ICustomerAddress[]>>
  >(`/customers/shipping-addresses`);
  return response.data;
};

export const getBranchesFn = async () => {
  const response = await API.get<IBranchesResponse>(`/branches/customers`);
  return response.data;
};

export const createAddressFn = async (payload: IAddressPayload) => {
  const response = await API.post<GenericResponse<any>>(
    `/customers/shipping-addresses`,
    payload
  );
  return response.data;
};

export const updateAddressFn = async (payload: {
  id: string;
  body: IAddressPayload;
}) => {
  const { id, body } = payload;
  const response = await API.patch<GenericResponse<any>>(
    `/customers/shipping-addresses/${id}`,
    body
  );
  return response.data;
};

export const setDefaultAddressFn = async (payload: { id: string }) => {
  const response = await API.patch<GenericResponse<any>>(
    `/customers/shipping-addresses/${payload.id}/make-default`
  );
  return response.data;
};

export const deleteAddressFn = async (payload: { id: string }) => {
  const response = await API.delete<GenericResponse<any>>(
    `/customers/shipping-addresses/${payload.id}`
  );
  return response.data;
};
