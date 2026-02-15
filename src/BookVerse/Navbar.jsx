import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">📚 BookVerse</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/booklist">BookList</Link></li>
        <li className="highlight">
          <Link to="/getbook">Get Your Book</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
