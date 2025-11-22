import API from "@/utils/axios";
import { GenericResponse } from "@/utils/types";

export const closeAccountFn = async (token: string) => {
  const response = await API.post<GenericResponse<any>>(
    "/customers/close-account",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};
