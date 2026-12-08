import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Features/userSlice";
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
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.users);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const result = await dispatch(loginUser(data));

    if (loginUser.fulfilled.match(result)) {
      navigate("/");
    }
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

          <Form onSubmit={handleSubmit(onSubmit)}>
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
                placeholder="Enter your password"
                {...register("password")}
              />
              <small className="error-text">{errors.password?.message}</small>
            </FormGroup>

            {error && (
              <p className="error-text">{error.message || "Login failed"}</p>
            )}

            <Button color="primary" block disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </Form>

          <p className="auth-link">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
