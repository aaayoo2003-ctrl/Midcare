import { configureStore } from "@reduxjs/toolkit";
import appointmentReducer from "../Features/appointmentSlice";
import userReducer from "../Features/userSlice";

// Configure the Redux store
export const store = configureStore({
  // Connect appointmentSlice and userSlice reducers
  reducer: {
    // Get appointmentReducer from appointmentSlice.js
    appointments: appointmentReducer,

    // Get userReducer from userSlice.js
    users: userReducer,
  },
});
