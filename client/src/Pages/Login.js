import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Features/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "reactstrap";

const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.users);

  const handleLogin = () => {
    const userData = {
      email: email,
      password: password,
    };

    dispatch(loginUser(userData)).then((result) => {
      if (loginUser.fulfilled.match(result)) {
        navigate("/");
      }
    });
  };

  return (
    <Container className="auth-container">
      <Row className="auth-card">
        <Col md="6" className="auth-image">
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

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
          >
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                onChange={(e) => setemail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                onChange={(e) => setpassword(e.target.value)}
              />
            </div>

            {error && (
              <p className="error-text">{error.message || "Login failed"}</p>
            )}

            <Button color="primary" block type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="auth-link">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
