import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IAuthState {
  user: {
    id: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    profilePicture: string | null;
    status: string;
    verified: boolean;
    socialMedia: {
      facebook: string;
      twitter: string;
      instagram: string;
    };
    createdAt: string;
    updatedAt: string;
  } | null;
}

const initialState: IAuthState = {
  user: null,
};

export const authSlice = createSlice({
  name: "jennysGlowAppAuth",
  initialState,
  reducers: {
    authLogin(state, action: PayloadAction<{ customer: any }>) {
      state.user = action.payload.customer;
    },
    authLogout(state) {
      state.user = null;
    },
  },
});

export const { authLogin, authLogout } = authSlice.actions;
export default authSlice.reducer;
