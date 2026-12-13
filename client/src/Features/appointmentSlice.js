import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

// API server URL
const API = ENV.SERVER_URL;

// GET appointments
// Create an async thunk to fetch all appointments
export const getAppointments = createAsyncThunk(
  "appointments/getAppointments",
  async (_, thunkAPI) => {
    try {
      // Send GET request to the server
      const response = await axios.get(`${API}/getAppointments`);
      return response.data;
    } catch (error) {
      // Handle errors and return error information
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// ADD appointment
// Create an async thunk to add a new appointment
export const addAppointment = createAsyncThunk(
  "appointments/addAppointment",
  async (appointmentData, thunkAPI) => {
    try {
      // Send POST request with appointment data
      const response = await axios.post(
        `${API}/addAppointment`,
        appointmentData,
      );

      return response.data.appointment || response.data;
    } catch (error) {
      // Handle errors and return error information
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// DELETE appointment
// Create an async thunk to delete an appointment
export const deleteAppointment = createAsyncThunk(
  "appointments/deleteAppointment",
  async (id, thunkAPI) => {
    try {
      // Send DELETE request using the appointment ID
      await axios.delete(`${API}/deleteAppointment/${id}`);
      return id;
    } catch (error) {
      // Handle errors and return error information
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// UPDATE appointment
// Create an async thunk to update an existing appointment
export const updateAppointment = createAsyncThunk(
  "appointments/updateAppointment",
  async ({ id, data }, thunkAPI) => {
    try {
      // Send PUT request with updated appointment data
      const response = await axios.put(`${API}/updateAppointment/${id}`, data);

      return response.data.appointment;
    } catch (error) {
      // Handle errors and return error information
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message },
      );
    }
  },
);

// Create the appointment slice
const appointmentSlice = createSlice({
  name: "appointments",

  // Define the initial state
  initialState: {
    appointments: [],
    loading: false,
    error: null,
  },

  // No additional reducers are needed
  reducers: {},

  // Handle the pending, fulfilled, and rejected actions
  extraReducers: (builder) => {
    builder

      // GET
      // Handle fetching appointments
      .addCase(getAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAppointments.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload;
      })
      .addCase(getAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ADD
      // Handle adding a new appointment
      .addCase(addAppointment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addAppointment.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments.push(action.payload);
      })
      .addCase(addAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE
      // Handle deleting an appointment
      .addCase(deleteAppointment.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteAppointment.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = state.appointments.filter(
          (appointment) => appointment._id !== action.payload,
        );
      })
      .addCase(deleteAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE
      // Handle updating an appointment
      .addCase(updateAppointment.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateAppointment.fulfilled, (state, action) => {
        state.loading = false;

        // Find the appointment using its ID
        const index = state.appointments.findIndex(
          (appointment) => appointment._id === action.payload._id,
        );

        // Replace the old appointment with the updated one
        if (index !== -1) {
          state.appointments[index] = action.payload;
        }
      })
      .addCase(updateAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export the appointment reducer
export default appointmentSlice.reducer;
