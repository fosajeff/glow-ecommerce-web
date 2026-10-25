import apiClient from "@/utils/axios";
import { GuestCustomer } from "@/utils/types";

export interface BookingCartItem {
  stockId: string;
  quantity: number;
  name?: string;
  price?: number;
  currency?: string;
  weight?: number;
  images?: string[];
  unavailable?: boolean;
}

export interface BookingSale {
  id: string;
  orderNumber: string;
  status: "BOOKED" | "SUCCESSFUL" | "CANCELLED" | string;
  shippingStatus: string;
  paymentMethod: "PAYSTACK" | "PAYSTACK_USD" | "DIRECT_TRANSFER" | string;
  amount: number;
  currency: string;
  receiptUrl?: string;
  bookedAt?: string;
}

export interface BookingData {
  id: string;
  accessCode: string;
  guestInfo: GuestCustomer;
  cartItems: BookingCartItem[];
  status: "ACTIVE" | "CONVERTED" | "EXPIRED";
  convertedSaleId?: string | null;
  expiresAt: string;
  createdAt: string;
  updatedAt?: string;
  // Present once the booking has been submitted as an order (status === "CONVERTED")
  sale?: BookingSale | null;
  // Returned to the guest on create and lookup; authorises updateBookingFn
  manageToken?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  data: BookingData;
}

/**
 * Create a booking (draft cart + guest info) after step 1 of guest checkout
 */
export const createBookingFn = async (payload: {
  guestInfo: GuestCustomer;
  cartItems: Array<{ stockId: string; quantity: number }>;
  turnstileToken?: string;
}): Promise<BookingResponse> => {
  const response = await apiClient.post("/bookings", payload);
  return response.data;
};

/**
 * Update a pending booking's guest details and cart (when the guest edits step 1 again)
 */
export const updateBookingFn = async (payload: {
  token: string;
  guestInfo: GuestCustomer;
  cartItems: Array<{ stockId: string; quantity: number }>;
}): Promise<BookingResponse> => {
  const response = await apiClient.patch("/bookings/manage", payload);
  return response.data;
};

/**
 * Look up a booking by access code + email (guest, expires after 7 days)
 */
export const getBookingFn = async (
  accessCode: string,
  email: string
): Promise<BookingResponse> => {
  const response = await apiClient.get(`/bookings/lookup`, {
    params: { accessCode, email },
  });
  return response.data;
};

/**
 * Look up a booking from the signed link in the booking email
 */
export const getBookingByTokenFn = async (
  token: string
): Promise<BookingResponse> => {
  const response = await apiClient.get(`/bookings/manage`, {
    params: { token },
  });
  return response.data;
};

/**
 * Add a product to a pending booking - persists immediately
 */
export const addBookingItemFn = async (
  accessCode: string,
  payload: { email: string; stockId: string; quantity: number }
): Promise<BookingResponse> => {
  const response = await apiClient.post(
    `/bookings/${accessCode}/items`,
    payload
  );
  return response.data;
};

/**
 * Update/re-upload the payment receipt on a booking's submitted order,
 * while it's still awaiting admin confirmation
 */
export const updateBookingReceiptFn = async (
  accessCode: string,
  payload: { email: string; receiptUrl: string }
): Promise<BookingResponse> => {
  const response = await apiClient.post(
    `/bookings/${accessCode}/receipt`,
    payload
  );
  return response.data;
};
