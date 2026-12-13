import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAppointments,
  updateAppointment,
} from "../Features/appointmentSlice";
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
} from "reactstrap";

// Edit Appointment page component
const EditAppointment = () => {
  // Get the appointment ID from the URL
  const { id } = useParams();

  // Initialize Redux dispatch and navigation
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get appointments from Redux store
  const { appointments } = useSelector((state) => state.appointments);

  // Find the appointment using its ID
  const appointment = appointments.find((a) => a._id === id);

  // Define states for appointment form data
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [doctor, setDoctor] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentType, setAppointmentType] = useState("In-Person");
  const [services, setServices] = useState([]);

  // List of available doctors
  const doctors = [
    "Dr. Fatima (Cardiology)",
    "Dr. Aisha (Dermatology)",
    "Dr. Sara (Pediatrics)",
    "Dr. Maryam (Dentistry)",
  ];

  // Fetch appointments from the server if the Redux store is empty

  useEffect(() => {
    if (appointments.length === 0) dispatch(getAppointments());
  }, [dispatch, appointments.length]);

  // Fill the form with the current appointment data

  useEffect(() => {
    if (appointment) {
      setPatientName(appointment.patientName);
      setPatientEmail(appointment.patientEmail);
      setDoctor(appointment.doctor);
      setAppointmentDate(appointment.appointmentDate.slice(0, 10)); // yyyy-mm-dd
      setAppointmentType(appointment.appointmentType);
      setServices(appointment.services || []);
    }
  }, [appointment]);

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare the updated appointment data
    const data = {
      patientName,
      patientEmail,
      doctor,
      appointmentDate,
      appointmentType,
      services,
    };

    try {
      // Send updated appointment data using Redux
      await dispatch(updateAppointment({ id, data })).unwrap();
      alert("Appointment updated successfully!");
      navigate("/appointments");
    } catch (err) {
      // Handle update errors
      alert(err?.message || "Something went wrong, please try again.");
    }
  };

  // Display loading message while appointment is not available
  if (!appointment) {
    return (
      <Container className="mt-4">
        <p>Loading appointment...</p>
      </Container>
    );
  }

  return (
    <div className="appointment-page">
      {/* Page header */}
      <div className="appointment-header">
        <Container>
          <h2>Edit Appointment</h2>
          <p>Update the appointment details.</p>
        </Container>
      </div>

      {/* Appointment edit form container */}
      <Container className="appointment-container">
        <div className="appointment-form">
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <FormGroup>
                  <Label>Patient Name</Label>
                  {/* Patient name input */}
                  <Input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                  />
                </FormGroup>
              </Col>
              <Col md={6}>
                <FormGroup>
                  <Label>Email</Label>
                  {/* Display patient email as read-only */}
                  <Input type="email" value={patientEmail} readOnly disabled />
                </FormGroup>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <FormGroup>
                  <Label>Select Doctor</Label>
                  {/* Doctor selection dropdown */}
                  <Input
                    type="select"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    required
                  >
                    <option value="">Choose a doctor</option>
                    {doctors.map((doc, index) => (
                      <option key={index} value={doc}>
                        {doc}
                      </option>
                    ))}
                  </Input>
                </FormGroup>
              </Col>
              <Col md={6}>
                <FormGroup>
                  <Label>Appointment Date</Label>
                  {/* Appointment date input */}
                  <Input
                    type="date"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    required
                  />
                </FormGroup>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <FormGroup>
                  <Label>Appointment Type</Label>
                  {/* Appointment type selection */}
                  <Input
                    type="select"
                    value={appointmentType}
                    onChange={(e) => setAppointmentType(e.target.value)}
                    required
                  >
                    <option value="In-Person">In-Person</option>
                    <option value="Online">Online</option>
                  </Input>
                </FormGroup>
              </Col>
              <Col md={6}>
                <FormGroup>
                  <Label>Service</Label>
                  {/* Service selection dropdown */}
                  <Input
                    type="select"
                    value={services[0] || ""}
                    onChange={(e) => setServices([e.target.value])}
                    required
                  >
                    <option value="">Choose a service</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Medical Checkup">Medical Checkup</option>
                    <option value="Follow-up">Follow-up</option>
                  </Input>
                </FormGroup>
              </Col>
            </Row>

            {/* Submit updated appointment details */}
            <Button
              color="primary"
              type="submit"
              className="appointment-submit"
            >
              Save Changes
            </Button>
          </Form>
        </div>
      </Container>
    </div>
  );
};

// Export Edit Appointment component
export default EditAppointment;
