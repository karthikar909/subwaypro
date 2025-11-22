import React from "react";
import { Link } from "react-router-dom";
import "./style.css"

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">HOME</Link>
        <Link to="/menu">MENU</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/store">STORE</Link>
      </div>

      <div className="nav-button">
        <Link to="/contact" className="contact-btn">TALK TO US</Link>
      </div>
    </nav>
  );
}

export default Navbar;