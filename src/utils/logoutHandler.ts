import { logoutFn } from "@/features/auth/authApi";
import { clearAllTokens } from "./token";

let logoutHandler: (() => void) | null = null;

export const setLogoutHandler = (fn: () => void) => {
  logoutHandler = fn;
};

export const performLogout = async () => {
  try {
    await logoutFn(); // Call backend logout
  } catch (error) {
    console.error("Logout API call failed:", error);
  } finally {
    clearAllTokens(); // Clear both tokens
    if (logoutHandler) {
      logoutHandler();
    }
  }
};

export const triggerLogoutHandler = () => {
  if (logoutHandler) {
    performLogout();
  } else {
    console.warn("Logout handler not set yet");
    // Fallback: clear tokens even if handler not set
    clearAllTokens();
  }
};
