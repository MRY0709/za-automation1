import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">ZA Automation</div>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Home
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Services
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Clients
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
