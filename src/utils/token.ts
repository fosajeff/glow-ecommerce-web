import Cookies from "js-cookie";

// Set the access token in a cookie
export const setAccessToken = (token: string) => {
  Cookies.set("jennysGlowWeb", token);
};

// Get the access token from a cookie
export const getAccessToken = () => {
  return Cookies.get("jennysGlowWeb");
};

// Remove the access token from the cookie
export const removeAccessToken = () => {
  Cookies.remove("jennysGlowWeb");
};

// Set the refresh token in a cookie
export const setRefreshToken = (token: string) => {
  Cookies.set("jennysGlowWebRefresh", token, { expires: 1 }); // expires in 1 day
};

// Get the refresh token from a cookie
export const getRefreshToken = () => {
  return Cookies.get("jennysGlowWebRefresh");
};

// Remove the refresh token from the cookie
export const removeRefreshToken = () => {
  Cookies.remove("jennysGlowWebRefresh");
};

// Clear all tokens
export const clearAllTokens = () => {
  removeAccessToken();
  removeRefreshToken();
};
