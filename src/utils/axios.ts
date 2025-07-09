import { triggerLogoutHandler } from "./logoutHandler";
import { getAccessToken } from "./token";
import axios from "axios";

// Create an Axios instance
const baseURL = process.env.NEXT_PUBLIC_JENNYS_GLOW_BASE_URL;

const API = axios.create({
  baseURL,
  withCredentials: true,
});

API.defaults.headers.common = {
  "Content-Type": "application/json",
  // "Cache-Control": "no-cache",
  Accept: "application/json",
};

// Request interceptor to attach access token
API.interceptors.request.use((config) => {
  const accessToken = getAccessToken();
  if (accessToken) {
    config.headers["Authorization"] = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor to handle 403 status code
API.interceptors.response.use(
  (response) => {
    // If the response is successful, just return it
    return response;
  },
  (error) => {
    const isShippingEndpoint = error.config.url.includes(
      "/customers/shipping-addresses"
    );

    // Skip logout for 401 on this specific endpoint
    if (error.response?.status === 401 && !isShippingEndpoint) {
      triggerLogoutHandler();
    }
    // // If the error response has a status code of 403, redirect to /login
    // if (error.response && error.response.status === 401) {
    //   triggerLogoutHandler();
    // }
    // Return the error so that the calling code can handle it if needed
    return Promise.reject(error);
  }
);

export default API;
