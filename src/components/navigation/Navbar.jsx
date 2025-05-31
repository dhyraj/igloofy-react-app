import React from "react";
import "./navbar.css"; // Assuming you have a CSS file for styling

import { RiMenu2Line, RiCloseLine } from "react-icons/ri";
import logo from "../../assets/logo.jpeg"; // Adjust the path as necessary


const Navbar = () => {
  return (
    <div className="nav_bar">
      <div className="nav_bar-links">
        <div className="home_navbar_link_logo">
          <img src={logo} alt="logo" />
          <h1> IGLOOfy</h1>
        </div>
        <div className="nav_bar-links_components">
          <p>
            <a href="#home">Home</a>
          </p>
          <p>
            <a href="#support">Support</a>
          </p>
          <p>
            <a href="#about">About</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
