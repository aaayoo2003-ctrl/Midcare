import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addAppointment } from "../Features/appointmentSlice";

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

const BookAppointment = () => {
  const user = useSelector((state) => state.users.user);

  const [patientName, setPatientName] = useState(user?.name || "");
  const [patientEmail, setPatientEmail] = useState(user?.email || "");
  const [doctor, setDoctor] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentType, setAppointmentType] = useState("In-Person");
  const [services, setServices] = useState([]);
  const [profilePic, setProfilePic] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const doctors = [
    "Dr. Fatima (Cardiology)",
    "Dr. Aisha (Dermatology)",
    "Dr. Sara (Pediatrics)",
    "Dr. Maryam (Dentistry)",
  ];

  // Function to handle file input change
  const handleFileChange = (event) => {
    const uploadFile = event.target.files[0];

    if (!uploadFile) {
      alert("No file uploaded");
    } else {
      setProfilePic(event.target.files[0]);
    }
  };

  const handleServiceChange = (service) => {
    if (services.includes(service)) {
      setServices(services.filter((item) => item !== service));
    } else {
      setServices([...services, service]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare appointment data
    const appointmentData = new FormData();

    appointmentData.append("patientName", patientName);
    appointmentData.append("patientEmail", patientEmail);
    appointmentData.append("doctor", doctor);
    appointmentData.append("appointmentDate", appointmentDate);
    appointmentData.append("appointmentType", appointmentType);
    appointmentData.append("services", JSON.stringify(services));

    if (profilePic) {
      appointmentData.append("profilePic", profilePic);
    }

    try {
      await dispatch(addAppointment(appointmentData)).unwrap();

      alert("Appointment booked successfully!");
      navigate("/appointments");
    } catch (err) {
      console.log("Booking error:", err);
      alert(err?.message || "Something went wrong, please try again.");
    }
  };

  return (
    <div className="appointment-page">
      <div className="appointment-header">
        <Container>
          <h2>Book an Appointment</h2>
          <p>Choose your doctor and select the service you need.</p>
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
                    placeholder="Patient Name"
                    value={patientName}
                    readOnly
                    required
                  />
                </FormGroup>
              </Col>

              <Col md={6}>
                <FormGroup>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={patientEmail}
                    readOnly
                    required
                  />
                </FormGroup>
              </Col>
            </Row>

            {/* Patient Profile Photo */}

            <FormGroup>
              <Label>Patient Profile Photo</Label>

              <Input
                type="file"
                name="profilePic"
                accept="image/*"
                onChange={handleFileChange}
              />
            </FormGroup>

            {profilePic && (
              <div className="mb-3">
                <p>Selected Profile Photo:</p>

                <img
                  src={URL.createObjectURL(profilePic)}
                  alt="Patient Profile"
                  width="120"
                  height="120"
                  style={{
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                />
              </div>
            )}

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

                  <FormGroup check>
                    <Input
                      type="radio"
                      name="appointmentType"
                      value="In-Person"
                      checked={appointmentType === "In-Person"}
                      onChange={(e) => setAppointmentType(e.target.value)}
                    />
                    <Label check>In-Person</Label>
                  </FormGroup>

                  <FormGroup check>
                    <Input
                      type="radio"
                      name="appointmentType"
                      value="Online"
                      checked={appointmentType === "Online"}
                      onChange={(e) => setAppointmentType(e.target.value)}
                    />
                    <Label check>Online</Label>
                  </FormGroup>
                </FormGroup>
              </Col>

              <Col md={6}>
                <FormGroup>
                  <Label>Services</Label>

                  <FormGroup check>
                    <Input
                      type="checkbox"
                      checked={services.includes("Consultation")}
                      onChange={() => handleServiceChange("Consultation")}
                    />
                    <Label check>Consultation</Label>
                  </FormGroup>

                  <FormGroup check>
                    <Input
                      type="checkbox"
                      checked={services.includes("Medical Checkup")}
                      onChange={() => handleServiceChange("Medical Checkup")}
                    />
                    <Label check>Medical Checkup</Label>
                  </FormGroup>

                  <FormGroup check>
                    <Input
                      type="checkbox"
                      checked={services.includes("Follow-up")}
                      onChange={() => handleServiceChange("Follow-up")}
                    />
                    <Label check>Follow-up</Label>
                  </FormGroup>
                </FormGroup>
              </Col>
            </Row>

            <Button
              color="primary"
              type="submit"
              className="appointment-submit"
            >
              Confirm Appointment
            </Button>
          </Form>
        </div>
      </Container>
    </div>
  );
};

export default BookAppointment;
