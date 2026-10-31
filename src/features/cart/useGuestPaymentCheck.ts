import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "next/navigation";
import { toaster } from "@/components/ui/toaster";
import { useAuth } from "@/features/auth/useAuth";
import { clearCart } from "./cartSlice";
import { trackGuestOrderFn } from "./guestCheckoutApi";
import {
  clearPendingGuestPayment,
  loadPendingGuestPayment,
} from "./pendingGuestPayment";

// Straight back from Paystack, our webhook may record the payment a moment after the page loads
const RETRY_INTERVAL_MS = 2000;
const RETRY_ATTEMPTS = 30; // about a minute

// On the cart page: settle a guest's pending Paystack order. Paid empties the guest cart (with a
// message explaining why), not paid keeps it silently, pending keeps it and checks again next visit.
// Arriving straight from Paystack, a pending order is re-checked for about a minute first.
export const useGuestPaymentCheck = () => {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuth();
  // Read once when the page opens: the cart page's own tab switches rewrite the URL and drop it
  const returnedReferenceRef = useRef(
    searchParams.get("reference")?.split("?")[0],
  );

  useEffect(() => {
    if (isAuthenticated) return;
    const pending = loadPendingGuestPayment();
    if (!pending) return;

    // Paystack's reference is our order number. Only a match means "straight back from paying
    // this order"; an old ?reference (history, a reload) is ignored.
    const fromPaystack = returnedReferenceRef.current === pending.reference;
    const attempts = fromPaystack ? RETRY_ATTEMPTS : 1;
    let stopped = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    // Another open cart tab may have settled this order already
    const stillPending = () =>
      loadPendingGuestPayment()?.reference === pending.reference;

    const check = async (attempt: number) => {
      try {
        const response = await trackGuestOrderFn(
          pending.reference,
          pending.email,
        );
        if (stopped || !stillPending()) return;
        const status = response?.data?.data?.[0]?.status;
        if (status === "SUCCESSFUL") {
          dispatch(clearCart());
          clearPendingGuestPayment();
          toaster.create({
            type: "success",
            title: "Payment received. Your order is confirmed.",
          });
          return;
        }
        if (status === "CANCELLED" || status === "FAILED") {
          // Not paid: the cart is simply kept, no message
          clearPendingGuestPayment();
          return;
        }
      } catch (error: any) {
        if (stopped || !stillPending()) return;
        // Order not found: nothing to settle. Network errors are retried like a pending order.
        if (error?.response?.status === 404) {
          clearPendingGuestPayment();
          return;
        }
      }
      // Still pending: check again shortly, then (after the last attempt) on the next visit
      if (attempt + 1 < attempts) {
        retryTimer = setTimeout(() => check(attempt + 1), RETRY_INTERVAL_MS);
      }
    };
    check(0);

    return () => {
      // Leaving the page stops the checks
      stopped = true;
      clearTimeout(retryTimer);
    };
  }, [isAuthenticated, dispatch]);
};
