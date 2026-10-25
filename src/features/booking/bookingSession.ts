import { BookingCartItem } from "./bookingApi";
import { GuestCustomer } from "@/utils/types";

const BOOKING_SESSION_KEY = "jennysGlowBookingSession";

export interface BookingSession {
  id: string;
  guestInfo: GuestCustomer;
  cartItems: BookingCartItem[];
  manageToken?: string;
}

// The booking this browser tab's guest checkout is filling in, so a reload reuses it
// (and step-1 edits update it) instead of creating a new booking and email.
const ACTIVE_BOOKING_KEY = "jennysGlowActiveBooking";

export interface ActiveBooking {
  id: string;
  manageToken: string;
}

export const saveActiveBooking = (booking: ActiveBooking) => {
  try {
    sessionStorage.setItem(ACTIVE_BOOKING_KEY, JSON.stringify(booking));
  } catch {
    // storage unavailable: a reload just creates a new booking, as before
  }
};

export const loadActiveBooking = (): ActiveBooking | null => {
  try {
    const raw = sessionStorage.getItem(ACTIVE_BOOKING_KEY);
    const booking = raw ? (JSON.parse(raw) as ActiveBooking) : null;
    return booking?.id && booking?.manageToken ? booking : null;
  } catch {
    return null;
  }
};

export const clearActiveBooking = () => {
  try {
    sessionStorage.removeItem(ACTIVE_BOOKING_KEY);
  } catch {
    // ignore
  }
};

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
