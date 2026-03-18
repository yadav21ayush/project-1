import React from 'react';
import './Navbar.css'; 
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
       <Link to="/" className="logo">Mama's Point</Link>
      </div>
      <div className="navbar-center">
       <ul className="nav-links">
  
          <li><Link to="/">Home</Link></li>
          <li><Link to="/upload">Upload Blog</Link></li>

          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
      <div className="navbar-right">
        <a href="/cart" className="cart-icon" aria-label="blogging profile">
          <i className="fas fa-blog"></i>
          <span className="cart-count">U</span>
        </a>
        <a href="/account" className="user-icon" aria-label="User Account">
          <i className="fas fa-user"></i>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;   