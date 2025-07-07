import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { authLogout } from "./authSlice";
import { getAccessToken, removeAccessToken } from "@/utils/token";
import { useCart } from "../cart/useCart";
import { useWishlist } from "../wishlist/useWishlist";
import { setCartItem } from "../cart/cartSlice";
import { setWishlistItem } from "../wishlist/wishlistSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const accessToken = getAccessToken();
  const isAuthenticated = !!accessToken;

  const { user } = useSelector((state: RootState) => state.jennysGlowAuth);

  const logout = (cartItems: any, wishlistItems: any) => {
    removeAccessToken();
    dispatch(setCartItem(cartItems));
    dispatch(setWishlistItem(wishlistItems));
    dispatch(authLogout());
  };

  return { isAuthenticated, user, logout };
};
