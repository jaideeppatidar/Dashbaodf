// src/store.ts
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";

const user = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user") as string)
  : null;

const token = localStorage.getItem("token") || null;

// Preloaded state ke liye type define karein
interface AuthState {
  user: any; 
  token: string | null;
}

interface RootState {
  auth: AuthState;
}

const preloadedState: RootState = {
  auth: {
    user: user,
    token: token,
  },
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  preloadedState,
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type AppDispatch = typeof store.dispatch;
export type RootStateType = ReturnType<typeof store.getState>;

export default store;
