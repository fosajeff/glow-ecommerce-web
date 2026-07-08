import { BookingCartItem } from "./bookingApi";
import { GuestCustomer } from "@/utils/types";

const BOOKING_SESSION_KEY = "jennysGlowBookingSession";

export interface BookingSession {
  id: string;
  guestInfo: GuestCustomer;
  cartItems: BookingCartItem[];
}

export const saveBookingSession = (session: BookingSession) => {
  sessionStorage.setItem(BOOKING_SESSION_KEY, JSON.stringify(session));
};

export const loadBookingSession = (
  expectedId: string
): BookingSession | null => {
  const raw = sessionStorage.getItem(BOOKING_SESSION_KEY);
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as BookingSession;
    return session?.id === expectedId ? session : null;
  } catch {
    return null;
  }
};

export const clearBookingSession = () => {
  sessionStorage.removeItem(BOOKING_SESSION_KEY);
};
