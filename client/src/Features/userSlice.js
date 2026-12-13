import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

// API server URL
const API = ENV.SERVER_URL;

// REGISTER USER
// Create an async thunk to register a new user
export const registerUser = createAsyncThunk(
  "users/registerUser",
  async (userData, thunkAPI) => {
    try {
      // Send POST request with user data
      const response = await axios.post(`${API}/register`, userData);
      return response.data;
    } catch (error) {
      // Handle errors and return error information
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// LOGIN USER
// Create an async thunk to log in an existing user
export const loginUser = createAsyncThunk(
  "users/loginUser",
  async (userData, thunkAPI) => {
    try {
      // Send POST request with login information
      const response = await axios.post(`${API}/login`, userData);
      return response.data;
    } catch (error) {
      // Handle errors and return error information
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Create the user slice
const userSlice = createSlice({
  name: "users",

  // Define the initial state
  initialState: {
    user: null,
    token: null,
    loading: false,
    error: null,
    success: false,
  },

  // Define reducers to manage user state
  reducers: {
    // Log out the user and clear user data
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      state.success = false;
    },
    // Clear error and success messages
    clearUserMessages: (state) => {
      state.error = null;
      state.success = false;
    },
  },

  // Handle pending, fulfilled, and rejected actions
  extraReducers: (builder) => {
    builder

      // REGISTER
      // Handle user registration states
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGIN
      // Handle user login states
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export user actions
export const { logout, clearUserMessages } = userSlice.actions;

// Export the user reducer
export default userSlice.reducer;
