import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../Features/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "reactstrap";

// Define the validation schema for registration
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
});

// Register page component
const Register = () => {
  // Initialize Redux dispatch and navigation
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get loading and error states from Redux store
  const { loading, error } = useSelector((state) => state.users);

  // Define states for registration form fields
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");

  // Initialize React Hook Form and validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Function to handle form submission
  const onSubmit = (data) => {
    // Prepare user registration data
    const userData = {
      name: data.name,
      email: data.email,
      password: data.password,
    };

    // Send registration request using Redux
    dispatch(registerUser(userData)).then((result) => {
      // Navigate to login page if registration is successful
      if (registerUser.fulfilled.match(result)) {
        navigate("/login");
      }
    });
  };

  // Display the registration form
  return (
    <Container className="auth-container">
      <Row className="auth-card">
        <Col md="6" className="auth-image">
          {/* Display the medical care image */}
          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85"
            alt="Medical care"
          />
          <div className="image-overlay">
            <h2>Join MediCare</h2>
            <p>Your health, our priority.</p>
          </div>
        </Col>

        <Col md="6" className="auth-form">
          <h2>Create Account</h2>
          <p>Register to book your medical appointments.</p>

          {/* Registration form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Full name input field */}
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your full name"
                {...register("name", {
                  onChange: (e) => setname(e.target.value),
                })}
              />
              <small className="error-text">{errors.name?.message}</small>
            </div>

            {/* Email input field */}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                {...register("email", {
                  onChange: (e) => setemail(e.target.value),
                })}
              />
              <small className="error-text">{errors.email?.message}</small>
            </div>

            {/* Password input field */}
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                {...register("password", {
                  onChange: (e) => setpassword(e.target.value),
                })}
              />
              <small className="error-text">{errors.password?.message}</small>
            </div>

            {/* Confirm password input field */}
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm password"
                {...register("confirmPassword", {
                  onChange: (e) => setconfirmPassword(e.target.value),
                })}
              />
              <small className="error-text">
                {errors.confirmPassword?.message}
              </small>
            </div>

            {/* Display registration error message */}
            {error && (
              <p className="error-text">
                {error.message || "Registration failed"}
              </p>
            )}

            {/* Submit registration form */}
            <Button color="primary" block type="submit" disabled={loading}>
              {loading ? "Registering..." : "Create Account"}
            </Button>
          </form>

          {/* Link to login page */}
          <p className="auth-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
};

// Export Register component
export default Register;
