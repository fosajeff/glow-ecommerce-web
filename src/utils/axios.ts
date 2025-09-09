import {
  getAccessToken,
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
  clearAllTokens,
} from "./token";
import axios from "axios";

// Create an Axios instance
const baseURL = process.env.NEXT_PUBLIC_JENNYS_GLOW_BASE_URL;

const API = axios.create({
  baseURL,
  withCredentials: true,
});

API.defaults.headers.common = {
  "Content-Type": "application/json",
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

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

// Response interceptor to handle 401 status code and refresh tokens
API.interceptors.response.use(
  (response) => {
    // If the response is successful, just return it
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    const isShippingEndpoint = error.config.url.includes(
      "/customers/shipping-addresses"
    );
    const isCartRecalculateEndpoint =
      error.config.url.includes("/carts/recalculate");

    // If the error response has a status code of 401 and we haven't already tried to refresh
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry &&
      !isShippingEndpoint &&
      !isCartRecalculateEndpoint
    ) {
      if (isRefreshing) {
        // If we're already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            // Update the authorization header for queued requests
            const currentToken = getAccessToken();
            if (currentToken) {
              originalRequest.headers[
                "Authorization"
              ] = `Bearer ${currentToken}`;
            }
            return API(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = getRefreshToken();

      if (refreshToken) {
        try {
          // Try to refresh the token using raw axios to avoid interceptor loops
          const response = await axios.post(
            `${baseURL}/auth/customers/refresh-token`,
            {
              token: refreshToken,
            }
          );

          const newAccessToken = response.data.data.access.token;
          const newRefreshToken = response.data.data.refresh.token;

          // Update stored tokens
          setAccessToken(newAccessToken);
          setRefreshToken(newRefreshToken);

          // Ensure the authorization header is updated for the retry
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;

          processQueue(null, newAccessToken);
          isRefreshing = false;

          // Retry the original request with the new token
          return API(originalRequest);
        } catch (refreshError: any) {
          // Refresh failed, clear tokens and redirect to home page
          processQueue(refreshError, null);
          isRefreshing = false;
          clearAllTokens();
          window.location.href = "/";
          return Promise.reject(refreshError);
        }
      } else {
        // No refresh token available, clear tokens and redirect to home page
        isRefreshing = false;
        clearAllTokens();
        window.location.href = "/";
        return Promise.reject(error);
      }
    }

    // Skip logout for 401 on shipping endpoint but still reject the error
    if (error.response?.status === 401 && isShippingEndpoint) {
      return Promise.reject(error);
    }

    // Return the error so that the calling code can handle it if needed
    return Promise.reject(error);
  }
);

export default API;
