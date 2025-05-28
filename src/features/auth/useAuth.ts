import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { authLogout } from "./authSlice";
import { getAccessToken, removeAccessToken } from "@/utils/token";

export const useAuth = () => {
  const dispatch = useDispatch();
  const accessToken = getAccessToken();
  const isAuthenticated = !!accessToken;

  const { user } = useSelector((state: RootState) => state.jennysGlowAuth);

  const logout = () => {
    removeAccessToken();
    dispatch(authLogout());
  };

  return { isAuthenticated, user, logout };
};
