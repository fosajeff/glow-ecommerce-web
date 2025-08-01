import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { clearAllTokens } from "@/utils/token";

interface IAuthState {
  user: {
    id: string;
    email: string;
    username: string;
    firstName: string | null;
    lastName: string | null;
    phoneNumber: string | null;
    profilePicture: string | null;
    status: string;
    verified: boolean;
    socialMedia: {
      facebook: string | null;
      twitter: string | null;
      instagram: string | null;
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
    setProfile(
      state,
      action: PayloadAction<{
        firstName: string | null;
        lastName: string | null;
        profilePicture: string | null;
        phoneNumber: string | null;
        facebook: string | null;
        twitter: string | null;
        instagram: string | null;
      }>
    ) {
      if (state.user) {
        state.user = {
          ...state.user,
          firstName: action.payload.firstName,
          lastName: action.payload.lastName,
          profilePicture: action.payload.profilePicture,
          phoneNumber: action.payload.phoneNumber,
          socialMedia: {
            ...state.user.socialMedia,
            facebook: action.payload.facebook,
            twitter: action.payload.twitter,
            instagram: action.payload.instagram,
          },
        };
      }
    },
    authLogout(state) {
      state.user = null;
      // Clear tokens as additional safety measure
      clearAllTokens();
    },
  },
});

export const { authLogin, authLogout, setProfile } = authSlice.actions;
export default authSlice.reducer;
