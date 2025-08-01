import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { authLogout } from "./authSlice";
import { getAccessToken, clearAllTokens } from "@/utils/token";
import { useCart } from "../cart/useCart";
import { useWishlist } from "../wishlist/useWishlist";
import { setCartItem } from "../cart/cartSlice";
import { setWishlistItem } from "../wishlist/wishlistSlice";
import { logoutFn } from "./authApi";

export const useAuth = () => {
  const dispatch = useDispatch();
  const accessToken = getAccessToken();
  const isAuthenticated = !!accessToken;

  const { user } = useSelector((state: RootState) => state.jennysGlowAuth);

  const logout = async (cartItems: any, wishlistItems: any) => {
    try {
      // Call backend logout to invalidate tokens server-side
      await logoutFn();
    } catch (error) {
      console.error("Logout API call failed:", error);
    } finally {
      // Clear all tokens (both access and refresh)
      clearAllTokens();

      // Update cart and wishlist state
      dispatch(setCartItem(cartItems));
      dispatch(setWishlistItem(wishlistItems));

      // Clear user auth state
      dispatch(authLogout());
    }
  };

  return { isAuthenticated, user, logout };
};
