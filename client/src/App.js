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
  const user = useSelector((state) => state.users.user);

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const user = useSelector((state) => state.users.user);

  return (
    <BrowserRouter>
      {user && (
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      )}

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
          <Route path="/" element={<Home />} />

          <Route
            path="/doctors"
            element={<Doctors searchQuery={searchQuery} />}
          />

          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/appointments" element={<MyAppointments />} />
          <Route path="/edit-appointment/:id" element={<EditAppointment />} />
          <Route path="/location" element={<LocationService />} />
          <Route path="/about" element={<AboutDevelopers />} />
        </Route>

        <Route
          path="*"
          element={<Navigate to={user ? "/" : "/login"} replace />}
        />
      </Routes>

      {user && <Footer />}
    </BrowserRouter>
  );
};

export default App;
