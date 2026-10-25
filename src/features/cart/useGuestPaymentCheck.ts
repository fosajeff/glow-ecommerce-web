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

// On the cart page: settle a guest's pending Paystack order. Paid empties the guest cart (with a
// message explaining why), not paid keeps it silently, pending keeps it and checks again next visit.
export const useGuestPaymentCheck = () => {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuth();
  const hasCheckedRef = useRef(false);

  useEffect(() => {
    if (isAuthenticated || hasCheckedRef.current) return;
    const pending = loadPendingGuestPayment();
    if (!pending) return;
    hasCheckedRef.current = true;

    const returnedReference = searchParams.get("reference")?.split("?")[0];
    const reference = returnedReference || pending.reference;

    trackGuestOrderFn(reference, pending.email)
      .then((response) => {
        const status = response?.data?.data?.[0]?.status;
        if (status === "SUCCESSFUL") {
          dispatch(clearCart());
          clearPendingGuestPayment();
          toaster.create({
            type: "success",
            title: "Payment received. Your order is confirmed.",
          });
        } else if (status === "CANCELLED" || status === "FAILED") {
          // Not paid: the cart is simply kept, no message
          clearPendingGuestPayment();
        }
        // Still pending: keep the cart quietly and check again on the next visit
      })
      .catch((error) => {
        // Order not found: nothing to settle. Network errors keep it for the next visit.
        if (error?.response?.status === 404) clearPendingGuestPayment();
      });
  }, [isAuthenticated, searchParams, dispatch]);
};
