import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  patientEmail: { type: String, required: true, unique: true, immutable: true },
  doctor: { type: String, required: true },
  appointmentDate: { type: String, required: true },
  appointmentType: { type: String, default: "In-Person" },
  services: { type: [String], required: true },
  totalFee: { type: Number, default: 0 },
});

const AppointmentModel = mongoose.model("appointments", AppointmentSchema);

export default AppointmentModel;
