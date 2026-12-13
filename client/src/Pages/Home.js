import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";

// Home page component
const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="hero-text">
              <p className="hero-subtitle">WELCOME TO MEDICARE</p>
              <h1>Your Health, Our Priority</h1>
              <p className="hero-description">
                Quality healthcare and professional medical services for you and
                your family.
              </p>
              {/* Link to the doctors page */}
              <Link to="/doctors" className="home-button">
                Book with Our Professional Doctors
              </Link>
            </Col>
            <Col md={6} className="hero-image-column">
              {/* Display the clinic image */}
              <img
                src="https://images.pexels.com/photos/7108324/pexels-photo-7108324.jpeg?cs=srgb"
                alt="Modern MediCare Clinic"
                className="hero-image"
              />
            </Col>
          </Row>
        </Container>
      </div>

      {/* About Section */}
      <Container className="home-section">
        <h2>About Our Clinic</h2>

        <p>
          MediCare is a multi-specialty clinic that provides healthcare services
          through experienced doctors in different medical fields.
        </p>
      </Container>

      {/* Specialties Section */}
      <div className="specialties-section">
        <Container>
          <h2>Our Medical Specialties</h2>

          <Row>
            <Col md={3}>
              <div className="home-card cardiology-card">
                <h3>❤️</h3>
                <h4>Cardiology</h4>
                <p>Heart health and care.</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="home-card dermatology-card">
                <h3>🌸</h3>
                <h4>Dermatology</h4>
                <p>Skin care and treatment.</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="home-card pediatrics-card">
                <h3>🧸</h3>
                <h4>Pediatrics</h4>
                <p>Healthcare for children.</p>
              </div>
            </Col>

            <Col md={3}>
              <div className="home-card dentistry-card">
                <h3>🦷</h3>
                <h4>Dentistry</h4>
                <p>Dental care and treatment.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Services Section */}
      <div className="services-section">
        <Container>
          <h2>Our Services</h2>

          <Row>
            <Col md={4}>
              <div className="service-card">
                <h4>Medical Checkup</h4>
                <p>Regular health examinations and consultations.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="service-card">
                <h4>Online Consultation</h4>
                <p>Consult with doctors online from your home.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="service-card">
                <h4>Follow-up</h4>
                <p>Continue your treatment and monitor your health.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Why Choose Us Section */}
      <div className="why-section">
        <Container>
          <h2>Why Choose MediCare?</h2>

          <Row>
            <Col md={4}>
              <h4>Experienced Doctors</h4>
              <p>Professional doctors in different specialties.</p>
            </Col>

            <Col md={4}>
              <h4>Easy Booking</h4>
              <p>Book your appointment in a few simple steps.</p>
            </Col>

            <Col md={4}>
              <h4>Quality Care</h4>
              <p>We care about your health and comfort.</p>
            </Col>
          </Row>

          {/* Link to meet the doctors */}
          <Link to="/doctors" className="home-button">
            Meet Our Doctors
          </Link>
        </Container>
      </div>
    </div>
  );
};

// Export Home component
export default Home;
