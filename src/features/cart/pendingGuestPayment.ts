// A guest's Paystack order whose payment we haven't seen confirmed yet. The guest cart is
// kept until then, and the cart page checks this order on each visit for up to 24 hours.
const PENDING_GUEST_PAYMENT_KEY = "jennysGlowPendingGuestPayment";
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

export interface PendingGuestPayment {
  reference: string;
  email: string;
  savedAt: number;
}

export const savePendingGuestPayment = (reference: string, email: string) => {
  try {
    localStorage.setItem(
      PENDING_GUEST_PAYMENT_KEY,
      JSON.stringify({ reference, email, savedAt: Date.now() }),
    );
  } catch {
    // storage unavailable (private mode): the cart simply isn't emptied automatically
  }
};

export const loadPendingGuestPayment = (): PendingGuestPayment | null => {
  try {
    const raw = localStorage.getItem(PENDING_GUEST_PAYMENT_KEY);
    if (!raw) return null;
    const pending = JSON.parse(raw) as PendingGuestPayment;
    if (!pending?.reference || !pending?.email) return null;
    if (Date.now() - pending.savedAt > MAX_AGE_MS) {
      clearPendingGuestPayment();
      return null;
    }
    return pending;
  } catch {
    return null;
  }
};

export const clearPendingGuestPayment = () => {
  try {
    localStorage.removeItem(PENDING_GUEST_PAYMENT_KEY);
  } catch {
    // ignore
  }
};
