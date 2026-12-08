import * as yup from "yup";
export const appointmentSchemaValidation = yup.object().shape({
  patientName: yup.string().required("Patient name is required"),
  doctor: yup.string().required("Doctor name or email is required"),
  appointmentDate: yup.string().required("Please select an appointment date"),
  services: yup.string().required("Please specify at least one service"),
});
