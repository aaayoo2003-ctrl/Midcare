import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Features/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "reactstrap";

// Login page component
const Login = () => {
  // Define states for email and password
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  // Initialize Redux dispatch and navigation
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get loading and error states from Redux store
  const { loading, error } = useSelector((state) => state.users);

  // Function to handle user login
  const handleLogin = () => {
    // Prepare user login data
    const userData = {
      email: email,
      password: password,
    };

    // Send login request using Redux
    dispatch(loginUser(userData)).then((result) => {
      // Navigate to home page if login is successful
      if (loginUser.fulfilled.match(result)) {
        navigate("/");
      }
    });
  };

  // Display the login form
  return (
    <Container className="auth-container">
      <Row className="auth-card">
        <Col md="6" className="auth-image">
          {/* Display the healthcare image */}
          <img
            src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=900"
            alt="Healthcare"
          />
          <div className="image-overlay">
            <h2>Welcome Back</h2>
            <p>Your health matters to us.</p>
          </div>
        </Col>

        <Col md="6" className="auth-form">
          <h2>Login</h2>
          <p>Login to continue to MediCare.</p>

          {/* Login form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
          >
            {/* Email input field */}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                onChange={(e) => setemail(e.target.value)}
              />
            </div>

            {/* Password input field */}
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                onChange={(e) => setpassword(e.target.value)}
              />
            </div>

            {/* Display login error message */}
            {error && (
              <p className="error-text">{error.message || "Login failed"}</p>
            )}

            {/* Submit login form */}
            <Button color="primary" block type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          {/* Link to registration page */}
          <p className="auth-link">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
};

// Export Login component
export default Login;
