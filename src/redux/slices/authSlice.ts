// src/redux/slices/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id?: string;
  name?: string;
  email?: string;
  // add more user fields as needed
}

interface AuthState {
  user: User | null;
  token: string | null;
  uniqueId: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  uniqueId: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string; uniqueId?: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.uniqueId = action.payload.uniqueId || null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.uniqueId = null;
    },
    setUniqueId: (state, action: PayloadAction<string | null>) => {
      state.uniqueId = action.payload;
    },
  },
});

export const { loginSuccess, logout, setUniqueId } = authSlice.actions;
export default authSlice.reducer;
