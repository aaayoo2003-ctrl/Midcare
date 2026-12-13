import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";

// Doctors page component
const Doctors = ({ searchQuery }) => {
  // Store doctors information
  const doctors = [
    {
      id: 1,
      name: "Dr. Fatima",
      specialty: "Cardiology",
    },
    {
      id: 2,
      name: "Dr. Aisha",
      specialty: "Dermatology",
    },
    {
      id: 3,
      name: "Dr. Sara",
      specialty: "Pediatrics",
    },
    {
      id: 4,
      name: "Dr. Maryam",
      specialty: "Dentistry",
    },
  ];

  // Filter doctors by name or specialty
  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="doctors-page">
      {/* Page header */}
      <div className="doctors-header">
        <Container>
          <h2>Our Doctors</h2>

          <p>
            Meet our experienced doctors who are dedicated to providing the best
            healthcare for you.
          </p>
        </Container>
      </div>

      {/* Doctors list container */}
      <Container className="doctors-container">
        <Row>
          {/* Display filtered doctors */}
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <Col md={6} lg={3} key={doctor.id}>
                <div className="doctor-card">
                  <h4>{doctor.name}</h4>

                  <p className="doctor-specialty">
                    Specialty: {doctor.specialty}
                  </p>

                  {/* Link to book an appointment */}
                  <Link to="/book-appointment" className="doctor-button">
                    Book Appointment
                  </Link>
                </div>
              </Col>
            ))
          ) : (
            // Display message when no doctors are found
            <Col>
              <p>No doctors found.</p>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};

// Export Doctors component
export default Doctors;
