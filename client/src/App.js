import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Doctors from "./Pages/Doctors";
import BookAppointment from "./Pages/BookAppointment";
import MyAppointments from "./Pages/MyAppointment";
import EditAppointment from "./Pages/EditAppointment";
import LocationService from "./Pages/LocationService";
import AboutDevelopers from "./Pages/AboutDevelopers";

import Register from "./Pages/Register";
import Login from "./Pages/Login";

// Protect pages from users who are not logged in
const ProtectedRoute = () => {
  // Get the logged-in user from Redux store
  const user = useSelector((state) => state.users.user);

  // Allow access if user exists, otherwise redirect to login
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

// Main application component
const App = () => {
  // Define state for the search box
  const [searchQuery, setSearchQuery] = useState("");

  // Get the logged-in user from Redux store
  const user = useSelector((state) => state.users.user);

  return (
    <BrowserRouter>
      {/* Display Header only when a user is logged in */}
      {user && (
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      )}

      {/* Define application routes */}
      <Routes>
        {/* Public Pages */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />

        <Route
          path="/register"
          element={user ? <Navigate to="/" replace /> : <Register />}
        />

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* Doctors page with search functionality */}
          <Route
            path="/doctors"
            element={<Doctors searchQuery={searchQuery} />}
          />

          {/* Appointment pages */}
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/appointments" element={<MyAppointments />} />
          <Route path="/edit-appointment/:id" element={<EditAppointment />} />

          {/* Location and About Developers pages */}
          <Route path="/location" element={<LocationService />} />
          <Route path="/about" element={<AboutDevelopers />} />
        </Route>

        {/* Redirect unknown routes to the appropriate page */}
        <Route
          path="*"
          element={<Navigate to={user ? "/" : "/login"} replace />}
        />
      </Routes>

      {/* Display Footer only when a user is logged in */}
      {user && <Footer />}
    </BrowserRouter>
  );
};

// Export App component
export default App;
