let logoutHandler: (() => void) | null = null;

export const setLogoutHandler = (fn: () => void) => {
  logoutHandler = fn;
};

export const triggerLogoutHandler = () => {
  if (logoutHandler) {
    logoutHandler();
  } else {
    console.warn("Logout handler not set yet");
  }
};
