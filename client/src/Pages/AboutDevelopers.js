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
            <li>
              React Documentation -{" "}
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                https://react.dev/
              </a>
            </li>

            <li>
              Reactstrap Documentation -{" "}
              <a
                href="https://reactstrap.github.io/"
                target="_blank"
                rel="noreferrer"
              >
                https://reactstrap.github.io/
              </a>
            </li>

            <li>
              MongoDB Documentation -{" "}
              <a
                href="https://www.mongodb.com/docs/"
                target="_blank"
                rel="noreferrer"
              >
                https://www.mongodb.com/docs/
              </a>
            </li>

            <li>
              Redux Toolkit Documentation -{" "}
              <a
                href="https://redux-toolkit.js.org/"
                target="_blank"
                rel="noreferrer"
              >
                https://redux-toolkit.js.org/
              </a>
            </li>

            <li>
              Git Documentation -{" "}
              <a
                href="https://git-scm.com/doc"
                target="_blank"
                rel="noreferrer"
              >
                https://git-scm.com/doc
              </a>
            </li>

            <li>
              GitHub Documentation -{" "}
              <a
                href="https://docs.github.com/"
                target="_blank"
                rel="noreferrer"
              >
                https://docs.github.com/
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </div>
  );
};

export default AboutDevelopers;
