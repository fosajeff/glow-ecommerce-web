import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IAuthState {
  // isAuthenticated: boolean;
  user: {
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    createdAt: string;
    updatedAt: string;
  } | null;
}

const initialState: IAuthState = {
  // isAuthenticated: false,
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authLogin(state, action: PayloadAction<{ user: any }>) {
      state.user = action.payload.user;
      // state.isAuthenticated = true;
    },
    authLogout(state) {
      state.user = null;
      // state.isAuthenticated = false;
    },
  },
});

export const { authLogin, authLogout } = authSlice.actions;
export default authSlice.reducer;
