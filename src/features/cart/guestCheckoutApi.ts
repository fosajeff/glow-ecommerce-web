import apiClient from "@/utils/axios";

export interface GuestCheckoutData {
  guestInfo: {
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
    deliveryType: string;
    shippingAddressId?: string; // ID of selected delivery option (terminal, store, etc.)
  };
  cartItems: Array<{
    stockId: string;
    quantity: number;
  }>;
  paymentMethod: "PAYSTACK" | "PAYSTACK_USD" | "DIRECT_TRANSFER";
  receiptUrl?: string; // For bank transfer payments
  bookingId?: string; // ID of the Booking (created at step 1) this order completes, if any
}

export interface GuestCheckoutResponse {
  success: boolean;
  message: string;
  data: {
    sale: {
      id: string;
      orderNumber: string; // also the Paystack payment reference
      status: string;
      [key: string]: unknown;
    };
    paymentLink: string;
    accessCode: string;
  };
}

export interface GuestOrderTrackingResponse {
  success: boolean;
  message: string;
  data: {
    data: Array<{
      id: string;
      reference: string;
      order_number: string;
      status: string;
      shipping_status: string;
      amount: number;
      currency: string;
      created_at: string;
      guest_info: {
        firstname: string;
        lastname: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        state: string;
        country: string;
      };
    }>;
    pagination: {
      page: number;
      limit: number;
      total: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  };
}

/**
 * Submit guest checkout order
 */
export const guestCheckoutFn = async (
  data: GuestCheckoutData
): Promise<GuestCheckoutResponse> => {
  const response = await apiClient.post("/sales/guest-checkout", { ...data, source: "WEBSITE" });
  return response.data;
};

/**
 * Track guest order by reference and email
 */
export const trackGuestOrderFn = async (
  reference: string,
  email: string
): Promise<GuestOrderTrackingResponse> => {
  const response = await apiClient.get(`/sales/track-guest-order`, {
    params: { reference, email },
  });
  return response.data;
};
