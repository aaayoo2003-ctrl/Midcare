import { Navbar, Nav, NavItem, Input } from "reactstrap";
import { Link } from "react-router-dom";
import {
  FaHeartbeat,
  FaHome,
  FaUserMd,
  FaCalendarPlus,
  FaCalendarCheck,
  FaMapMarkerAlt,
  FaUsers,
  FaSearch,
} from "react-icons/fa";

// Header component
const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <Navbar className="header-navbar">
      <Nav className="w-100 d-flex align-items-center justify-content-between">
        {/* Website logo and name */}
        <NavItem>
          <Link to="/" className="nav-brand">
            <FaHeartbeat /> MediCare
          </Link>
        </NavItem>

        <div className="d-flex align-items-center gap-3">
          {/* Home page link */}
          <NavItem>
            <Link to="/">
              <FaHome /> Home
            </Link>
          </NavItem>

          {/* Doctors page link */}
          <NavItem>
            <Link to="/doctors">
              <FaUserMd /> Doctors
            </Link>
          </NavItem>

          {/* Book Appointment page link */}
          <NavItem>
            <Link to="/book-appointment">
              <FaCalendarPlus /> Book Appointment
            </Link>
          </NavItem>

          {/* My Appointments page link */}
          <NavItem>
            <Link to="/appointments">
              <FaCalendarCheck /> My Appointments
            </Link>
          </NavItem>

          {/* Location page link */}
          <NavItem>
            <Link to="/location">
              <FaMapMarkerAlt /> Location
            </Link>
          </NavItem>

          {/* About Developers page link */}
          <NavItem>
            <Link to="/about">
              <FaUsers /> About Developers
            </Link>
          </NavItem>

          {/* Search Box Requirement */}
          <NavItem className="d-flex align-items-center">
            <FaSearch />
            <Input
              type="text"
              placeholder="Search doctors..."
              value={searchQuery}
              // Update the search query when the user types
              onChange={(e) => setSearchQuery(e.target.value)}
              className="header-search"
            />
          </NavItem>
        </div>
      </Nav>
    </Navbar>
  );
};

// Export Header component
export default Header;
