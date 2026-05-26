import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

import logo from "../assets/images/logo.png";
import { useState } from "react";

import SignupModal from "./SignupModal";

function Navbar() {
  const [showSignup, setShowSignup] = useState(false);
  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <img src={logo} alt="ZA Automation Logo" className="logo-img" />

          <h2 className="logo-text">ZA Automation</h2>
        </div>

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
        <div className="nav-actions">
          <ThemeToggle />

          <button className="login-btn">Login</button>

          <button className="signup-btn" onClick={() => setShowSignup(true)}>
            Signup
          </button>
        </div>
      </nav>
      <SignupModal
        isOpen={showSignup}
        onClose={() => setShowSignup(false)}
      />{" "}
    </>
  );
}

export default Navbar;
