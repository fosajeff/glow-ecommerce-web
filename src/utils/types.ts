export interface ISignup {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface GenericResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: any;
}
