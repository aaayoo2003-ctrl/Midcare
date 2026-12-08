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

const EditAppointment = () => {
  const { id } = useParams(); // id الموعد من الرابط
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { appointments } = useSelector((state) => state.appointments);
  const appointment = appointments.find((a) => a._id === id);

  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [doctor, setDoctor] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentType, setAppointmentType] = useState("In-Person");
  const [services, setServices] = useState([]);

  const doctors = [
    "Dr. Fatima (Cardiology)",
    "Dr. Aisha (Dermatology)",
    "Dr. Sara (Pediatrics)",
    "Dr. Maryam (Dentistry)",
  ];

  // لو فتحت الصفحة بعد refresh والـ store فاضي، نجيب المواعيد من السيرفر
  useEffect(() => {
    if (appointments.length === 0) dispatch(getAppointments());
  }, [dispatch, appointments.length]);

  // نعبي الفورم بالقيم الحالية للموعد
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      patientName,
      patientEmail,
      doctor,
      appointmentDate,
      appointmentType,
      services,
    };

    try {
      await dispatch(updateAppointment({ id, data })).unwrap();
      alert("Appointment updated successfully!");
      navigate("/appointments");
    } catch (err) {
      alert(err?.message || "Something went wrong, please try again.");
    }
  };

  if (!appointment) {
    return (
      <Container className="mt-4">
        <p>Loading appointment...</p>
      </Container>
    );
  }

  return (
    <div className="appointment-page">
      <div className="appointment-header">
        <Container>
          <h2>Edit Appointment</h2>
          <p>Update the appointment details.</p>
        </Container>
      </div>
      <Container className="appointment-container">
        <div className="appointment-form">
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <FormGroup>
                  <Label>Patient Name</Label>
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
                  <Input
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    required
                  />
                </FormGroup>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <FormGroup>
                  <Label>Select Doctor</Label>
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

export default EditAppointment;
