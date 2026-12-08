import { configureStore } from "@reduxjs/toolkit";
import appointmentReducer from "../Features/appointmentSlice";
import userReducer from "../Features/userSlice";

export const store = configureStore({
  reducer: {
    appointments: appointmentReducer,
    users: userReducer,
  },
});
