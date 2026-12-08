
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

const API = ENV.SERVER_URL;

// GET appointments
export const getAppointments = createAsyncThunk(
  "appointments/getAppointments",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(`${API}/getAppointments`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

// ADD appointment
export const addAppointment = createAsyncThunk(
  "appointments/addAppointment",
  async (appointmentData, thunkAPI) => {
    try {
      const response = await axios.post(
        `${API}/addAppointment`,
        appointmentData
      );

      return response.data.appointment || response.data;

    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

// DELETE appointment
export const deleteAppointment = createAsyncThunk(
  "appointments/deleteAppointment",
  async (id, thunkAPI) => {
    try {
      await axios.delete(`${API}/deleteAppointment/${id}`);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

// UPDATE appointment
export const updateAppointment = createAsyncThunk(
  "appointments/updateAppointment",
  async ({ id, data }, thunkAPI) => {
    try {
      const response = await axios.put(
        `${API}/updateAppointment/${id}`,
        data
      );

      return response.data.appointment;

    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

const appointmentSlice = createSlice({
  name: "appointments",

  initialState: {
    appointments: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // GET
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
      .addCase(deleteAppointment.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteAppointment.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = state.appointments.filter(
          (appointment) => appointment._id !== action.payload
        );
      })
      .addCase(deleteAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE
      .addCase(updateAppointment.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateAppointment.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.appointments.findIndex(
          (appointment) => appointment._id === action.payload._id
        );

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

export default appointmentSlice.reducer;
