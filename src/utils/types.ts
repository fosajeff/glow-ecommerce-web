export interface GenericResponse<T> {
  success: boolean;
  message: string;
  status?: string;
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
  socialMediaUrl: string;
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

export interface IChangePassword {
  newPassword: string;
  password: string;
}

export interface IPersonalProfile {
  firstName: string;
  lastName: string;
  profilePicture: string;
  phoneNumber: string;
  socialMediaUrl: string;
  facebook: string;
  twitter: string;
  instagram: string;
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
  note: string;
  rating: number;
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

export interface StockItem {
  stock_id: string;
  name: string;
  images: string[];
  currency: string;
  price: number;
  status?: "AVAILABLE" | "OUT_OF_STOCK" | "LOW_STOCK" | string;
  available_quantity?: number;
}

export interface ProductStats {
  highestQuantity: StockItem[];
  highestRevenue: StockItem[];
}

export interface IProductStatsResponse extends GenericResponse<ProductStats> {}

export interface IProductCategory {
  id: string;
  name: string;
  type: "SKINCARE" | "BATH & BODY";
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
  sort?: string;
  featured?: string;
  name?: string;
  startPrice?: string;
  endPrice?: string;
  status?: string;
  shippingStatus?: string;
  orderNumber?: string;
  reference?: string;
  stockName?: string;
  sortDirection?: string;
  sortBy?: string;
  paymentStatus?: string;
  trackingNumber?: string;
}

export interface IContactUsPayload {
  email: string;
  name: string;
  message: string;
  token: string;
}
export interface IAddressPayload {
  country: string;
  state: string;
  city: string;
  address: string;
  postalCode: string | null;
}

interface SocialMedia {
  facebook: string;
  twitter: string;
  instagram: string;
}

export interface Customer {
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
  socialMediaUrl: string;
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

export interface IDeliveryOption {
  id: string;
  amount: number | null;
  type: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  weight: string;
  percentageVat?: number;
  vat?: number;
  totalAmount?: number;
}

export type DeliveryType = "ABC_TERMINAL" | "HOME_DELIVERY" | "STORE_PICKUP";

// You could then make a more specific interface
export interface IDeliveryOptionWithType extends Omit<IDeliveryOption, "type"> {
  type: DeliveryType;
}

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

export interface ISelectOptions {
  label: string;
  value: string;
}

interface Branch {
  id: string;
  name: string;
  createdBy: string | null;
}

interface DeliveryAddress {
  id: string;
  city: string;
  state: string;
  address: string;
  country: string;
  postal_code: string | null;
}

export interface Stock {
  id: string;
  sale_id: string;
  stock_id: string;
  name: string;
  price: number;
  images: string[];
  quantity: number;
  currency: string;
  weight: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  soldById: string | null;
  customerId: string;
  branchId: string;
  stocks: Stock[];
  currency: string;
  amount: number;
  percentageVat: number;
  deliveredAt: string | null;
  deliveryAmount: number;
  dispatchedAt: string | null;
  dispatchNote: string | null;
  dispatchImageUrl: string | null;
  dispatchTrackingNumber: string | null;
  deliveryAddress: DeliveryAddress;
  status: string;
  deliveryType: string;
  customerSocialMedia: SocialMedia | null;
  vat: number;
  totalAmount: number;
  type: string;
  discount: number;
  dispatchedById: string | null;
  paymentMethod: string;
  receiptUrl?: string | null; // latest bank transfer receipt
  shippingStatus: string;
  dispatchedBy: any | null; // Replace 'any' with specific type if known
  soldBy: any | null; // Replace 'any' with specific type if known
  branch: Branch;
  customer: Customer;
  createdAt: string;
  updatedAt: string;
}

export interface IOrderResponse extends GenericResponse<DataResponse<Order[]>> {
  // Additional order-specific response properties here if needed
}

export interface IBranch {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  mapEmbedUrl?: string | null;
  createdById: string;
  createdBy: string | null;
}

export interface IReview {
  id: string;
  customerId: string;
  stockId: string;
  approvedById: string;
  rejectedById: string;
  message: string;
  rating: number;
  status: string;
  images: string;
  createdAt: string;
  updatedAt: string;
  customer: Customer;
  stock: Stock;
}

export interface IReviewResponse extends GenericResponse<
  DataResponse<IReview[]>
> {}

export interface IBranchesResponse extends GenericResponse<
  DataResponse<IBranch[]>
> {}

export interface IDiscount {
  name: string;
  description: string | null;
  type: "PERCENTAGE" | "AMOUNT";
  percentage: number;
  amount: number | null;
  scope: "ALL_PRODUCTS" | "CATEGORIES" | "PRODUCTS";
  enabled: boolean;
}

export interface IDiscountResponse extends GenericResponse<
  DataResponse<IDiscount[]>
> {}

// Guest Checkout Types
export interface GuestCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  socialMediaHandle?: string;
  country: string;
  streetAddress: string;
  postalCode?: string;
  city: string;
  state: string;
}

export interface GuestOrder {
  id: string;
  reference: string;
  order_number: string;
  status: string;
  shipping_status: string;
  amount: number;
  currency: string;
  created_at: string;
  guest_info: GuestCustomer;
}

export interface ICountry {
  name: string;
  country_id: number;
}

export interface ICountriesResponse extends GenericResponse<ICountry[]> {}
