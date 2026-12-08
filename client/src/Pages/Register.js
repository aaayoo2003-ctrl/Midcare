import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../Features/userSlice";
import { Link, useNavigate } from "react-router-dom";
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

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, success } = useSelector((state) => state.users);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const result = await dispatch(
      registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    );

    if (registerUser.fulfilled.match(result)) {
      navigate("/login");
    }
  };

  return (
    <Container className="auth-container">
      <Row className="auth-card">
        <Col md="6" className="auth-image">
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

          <Form onSubmit={handleSubmit(onSubmit)}>
            <FormGroup>
              <Label>Full Name</Label>
              <Input
                type="text"
                placeholder="Enter your full name"
                {...register("name")}
              />
              <small className="error-text">{errors.name?.message}</small>
            </FormGroup>

            <FormGroup>
              <Label>Email Address</Label>
              <Input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
              />
              <small className="error-text">{errors.email?.message}</small>
            </FormGroup>

            <FormGroup>
              <Label>Password</Label>
              <Input
                type="password"
                placeholder="Enter password"
                {...register("password")}
              />
              <small className="error-text">{errors.password?.message}</small>
            </FormGroup>

            <FormGroup>
              <Label>Confirm Password</Label>
              <Input
                type="password"
                placeholder="Confirm password"
                {...register("confirmPassword")}
              />
              <small className="error-text">
                {errors.confirmPassword?.message}
              </small>
            </FormGroup>

            {error && (
              <p className="error-text">
                {error.message || "Registration failed"}
              </p>
            )}

            {success && (
              <p className="success-text">Registration successful!</p>
            )}

            <Button color="primary" block disabled={loading}>
              {loading ? "Registering..." : "Create Account"}
            </Button>
          </Form>

          <p className="auth-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
