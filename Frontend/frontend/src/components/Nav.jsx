import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Signup from "./Signup"; // import your Signup component
import "./Nav.css";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSignup, setShowSignup] = useState(false); // state for modal
  const navigate = useNavigate();
  const token = localStorage.getItem("token"); // check if user is logged in

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload(); // refresh to update links
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <Link to="/">MyApp</Link>
        </div>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </div>

        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/admin">Admin</Link></li>
           <li><Link to="/Signup">Signup</Link></li>

          {/* Authentication Links */}
          {!token ? (
            <>
              {/* Show Signup modal instead of Login page */}
              <li>
               
              </li>
            </>
          ) : (
            <>
              <li><Link to="/protected">Protected</Link></li>
              <li>
                <button
                  onClick={handleLogout}
                  style={{
                    background: "none",
                    border: "none",
                    color: "white",
                    cursor: "pointer",
                    fontSize: "1rem",
                    padding: 0,
                  }}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      {/* Signup Modal */}
      {showSignup && (
        <div className="signup-modal">
          <div className="signup-modal-content">
            <button
              onClick={() => setShowSignup(false)}
              className="close-button"
            >
              &times;
            </button>
            <Signup />
          </div>
        </div>
      )}
    </>
  );
}
