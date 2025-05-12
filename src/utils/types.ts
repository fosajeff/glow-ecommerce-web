export interface ISignup {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface ISignin {
  email: string;
  password: string;
}

export interface IForgotPassword {
  email: string;
}

export interface IResetPassword {
  token: string;
  password: string;
}

export interface IVerifyAccount {
  token: string;
}

export interface IResendVerificationLink {
  email: string;
}

export interface GenericResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: any;
}
