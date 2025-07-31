import API from "@/utils/axios";
import {
  ISignup,
  GenericResponse,
  ISignin,
  IForgotPassword,
  IResetPassword,
  IVerifyAccount,
  IResendVerificationLink,
  Customer,
  IChangePassword,
  IPersonalProfile,
} from "@/utils/types";

export const signupFn = async (payload: ISignup) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/register`,
    payload
  );
  return response.data;
};

export const signinFn = async (payload: ISignin) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/login`,
    payload
  );
  return response.data;
};

export const forgotPasswordFn = async (payload: IForgotPassword) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/forgot-password`,
    payload
  );
  return response.data;
};

export const resetPasswordFn = async (payload: IResetPassword) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/reset-password`,
    payload
  );
  return response.data;
};

export const changePasswordFn = async (payload: IChangePassword) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/change-password`,
    payload
  );
  return response.data;
};

export const personalProfileFn = async (payload: IPersonalProfile) => {
  const response = await API.patch<GenericResponse<any>>(`/customers`, payload);
  return response.data;
};

export const verifyAccountFn = async (payload: IVerifyAccount) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/verify-email`,
    payload
  );
  return response.data;
};

export const resendVerificationLinkFn = async (
  payload: IResendVerificationLink
) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/resend-verification-email`,
    payload
  );
  return response.data;
};

export const getProfileFn = async () => {
  const response = await API.get<GenericResponse<Customer>>(
    `/customers/profile`
  );
  return response.data;
};

export const refreshTokenFn = async (refreshToken: string) => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/refresh-token`,
    { token: refreshToken }
  );
  return response.data;
};

export const logoutFn = async () => {
  const response = await API.post<GenericResponse<any>>(
    `/auth/customers/logout`
  );
  return response.data;
};
