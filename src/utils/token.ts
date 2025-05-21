import Cookies from "js-cookie";

// Set the token in a cookie
export const setAccessToken = (token: string) => {
  Cookies.set("jennysGlow", token);
};

// Get the token from a cookie
export const getAccessToken = () => {
  return Cookies.get("jennysGlow");
};

// Remove the token from the cookie
export const removeAccessToken = () => {
  Cookies.remove("jennysGlow");
};
