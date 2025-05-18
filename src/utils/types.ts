export interface GenericResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: any;
}

export interface IPagination {
  total: number;
  page: number;
  hasNext: boolean;
  hasPrev: boolean;
  limit: number;
}

export interface DataResponse<T> {
  data?: T;
  pagination: IPagination;
}

export interface ProductApiResponse {
  data: IProduct[];
  pagination: IPagination;
}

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

export interface IProduct {
  id: string;
  name: string;
  images: string[];
  weight: number;
  status: "AVAILABLE" | "OUT_OF_STOCK" | "LOW_STOCK" | string;
  quantity: number;
  currency: string;
  price: number;
  unit: string;
  rating: string;
  categoryId: string | null;
  approvedBy: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    username: string;
    inviter: unknown | null;
    branch: unknown | null;
  } | null;
  branch: {
    id: string;
    name: string;
    createdBy: unknown | null;
  } | null;
  category: {
    id: string;
    name: string;
    images: string[];
    description: string;
  } | null;
  totalAmount: number;
  branchId: string;
  description: string;
  reorderLevel: number;
  approvedById: string;
  createdAt: string;
  updatedAt: string;
}

export interface IProductCategory {
  id: string;
  name: string;
  images: string[];
  description: string;
  stockCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface IProductQueryParams {
  page?: number;
  limit?: number;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
}

export interface IAddressPayload {
  country: string;
  state: string;
  city: string;
  address: string;
  postalCode: string;
}

interface SocialMedia {
  facebook: string;
  twitter: string;
  instagram: string;
}

interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  country: string;
  state: string;
  city: string;
  address: string;
  profilePicture: string;
  email: string;
  phoneNumber: string;
  verified: boolean;
  socialMedia: SocialMedia;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICustomerAddress {
  id: string;
  customerId: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  default: boolean;
  createdAt: string;
  updatedAt: string;
  customer: Customer;
}

// export interface IDeliveryOption {
//   id: string;
//   amount: number | null;
//   type: string;
//   name: string;
//   address: string;
//   city: string;
//   state: string;
//   country: string;
//   weight: string;
// }

export interface IDeliveryOption {
  id: string;
  amount: number | null;
  type: string; // Could be more specific like 'ABC_TERMINAL' | 'HOME_DELIVERY' | 'STORE_PICKUP'
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  weight: string;
  percentageVat?: number; // Optional since it comes from the parent object
  vat?: number; // Optional calculated VAT amount
  totalAmount?: number; // Optional total amount including VAT
}

// If you want to be more specific with the delivery types
export type DeliveryType = "ABC_TERMINAL" | "HOME_DELIVERY" | "STORE_PICKUP";

// You could then make a more specific interface
export interface IDeliveryOptionWithType extends Omit<IDeliveryOption, "type"> {
  type: DeliveryType;
}

// Interface for the complete API response
export interface IDeliveryOptionsResponse {
  success: boolean;
  message: string;
  data: {
    totalAmount: number;
    percentageVat: number;
    vat: number;
    options: {
      [key in DeliveryType]?: IDeliveryOption[];
    };
  };
}
