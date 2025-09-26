"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { setLogoutHandler } from "@/utils/logoutHandler";
import { useCart } from "@/features/cart/useCart";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { useAuth } from "@/features/auth/useAuth";
import { ActiveDiscountProvider } from "@/features/discount/ActiveDiscountContext";
import { CurrencyProvider } from "@/providers/CurrencyProvider";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { items } = useCart();
  const { wishlist } = useWishlist();
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    setLogoutHandler(async () => {
      await logout(items, wishlist);
      router.push("/");
    });
  }, [items, wishlist, router, logout]);

  return (
    <CurrencyProvider>
      <ActiveDiscountProvider>{children}</ActiveDiscountProvider>
    </CurrencyProvider>
  );
}
