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

const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <Navbar className="header-navbar">
      <Nav className="w-100 d-flex align-items-center justify-content-between">
        <NavItem>
          <Link to="/" className="nav-brand">
            <FaHeartbeat /> MediCare
          </Link>
        </NavItem>

        <div className="d-flex align-items-center gap-3">
          <NavItem>
            <Link to="/">
              <FaHome /> Home
            </Link>
          </NavItem>

          <NavItem>
            <Link to="/doctors">
              <FaUserMd /> Doctors
            </Link>
          </NavItem>

          <NavItem>
            <Link to="/book-appointment">
              <FaCalendarPlus /> Book Appointment
            </Link>
          </NavItem>

          <NavItem>
            <Link to="/appointments">
              <FaCalendarCheck /> My Appointments
            </Link>
          </NavItem>

          <NavItem>
            <Link to="/location">
              <FaMapMarkerAlt /> Location
            </Link>
          </NavItem>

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
              onChange={(e) => setSearchQuery(e.target.value)}
              className="header-search"
            />
          </NavItem>
        </div>
      </Nav>
    </Navbar>
  );
};

export default Header;
