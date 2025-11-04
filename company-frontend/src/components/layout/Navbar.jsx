import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const isDepartmentsActive = location.pathname === "/";
  const isEmployeesActive = location.pathname === "/employees";

  return (
    <nav className="navbar">
      <div className="navbar-wrapper">
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <span className="brand-text">🏢EmpManage</span>
        </Link>

        <button
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${isOpen ? "active" : ""}`}>
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link
                className={`nav-link ${isDepartmentsActive ? "active" : ""}`}
                to="/"
                onClick={closeMenu}
              >
                Department Management
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isEmployeesActive ? "active" : ""}`}
                to="/employees"
                onClick={closeMenu}
              >
                Employee Management
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
