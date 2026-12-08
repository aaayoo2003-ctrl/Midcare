import { Container, Row, Col } from "reactstrap";

const AboutDevelopers = () => {
  const developers = [
    {
      id: 1,
      name: "Mahad",
      role: "Frontend Developer",
    },
    {
      id: 2,
      name: "Ayah",
      role: "Backend Developer",
    },
    {
      id: 3,
      name: "Thuraya",
      role: "Database Designer",
    },
  ];

  return (
    <div className="about-page">
      <div className="about-header">
        <Container>
          <h2>About Developers</h2>
          <p>Meet the Team Behind MediCare</p>
        </Container>
      </div>

      <Container className="about-container">
        <div className="about-intro">
          <h3>Who We Are</h3>
          <p>
            We are the team behind MediCare Clinic Management System. Our goal
            is to make healthcare services easier and more accessible through
            technology.
          </p>
        </div>

        <h3 className="team-title">Our Development Team</h3>

        <Row>
          {developers.map((developer) => (
            <Col md={4} key={developer.id}>
              <div className="developer-box">
                <h4>{developer.name}</h4>
                <p>{developer.role}</p>
              </div>
            </Col>
          ))}
        </Row>

        <div className="references-box">
          <h3>References & Resources</h3>

          <ul>
            <li>React Documentation</li>
            <li>Reactstrap Documentation</li>
            <li>MongoDB Documentation</li>
            <li>Redux Toolkit Documentation</li>
          </ul>
        </div>
      </Container>
    </div>
  );
};

export default AboutDevelopers;
