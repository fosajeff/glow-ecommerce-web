import { GenericResponse, ISignup } from "@/utils/types";
import { getAccessToken } from "../utils/token";
import axios from "axios";

// Create an Axios instance
const baseURL = process.env.NEXT_JENNYS_GLOW_BASE_URL;

const api = axios.create({
  withCredentials: true,
});

api.defaults.headers.common = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

// Request interceptor to attach access token
api.interceptors.request.use((config) => {
  const accessToken = getAccessToken();
  if (accessToken) {
    config.headers["Authorization"] = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor to handle 403 status code
api.interceptors.response.use(
  (response) => {
    // If the response is successful, just return it
    return response;
  },
  (error) => {
    // If the error response has a status code of 403, redirect to /login
    // if (error.response && error.response.status === 403) {
    //   window.location.href = "/login";
    // }
    // Return the error so that the calling code can handle it if needed
    return Promise.reject(error);
  }
);

export const signupFn = async (payload: ISignup) => {
  const response = await api.post<GenericResponse<any>>(
    `${baseURL}/auth/customers/register`,
    payload
  );
  return response.data;
};
