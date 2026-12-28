import type { TUser } from "@/types/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type TAuthState = {
  user: TUser | null;
  isInitializing: boolean;
  isFetchingUser: boolean;
};

const initialState: TAuthState = {
  user: null,
  isInitializing: true,
  isFetchingUser: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<TUser>) => {
      state.user = action.payload;
    },
    setInitialized: (state) => {
      state.isInitializing = false;
    },
    setFetchingUser: (state, action: PayloadAction<boolean>) => {
      state.isFetchingUser = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, setInitialized, setFetchingUser, logout } =
  authSlice.actions;
