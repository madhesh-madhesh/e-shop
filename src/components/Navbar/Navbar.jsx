import React from 'react';
import './Navbar.css';

const Navbar = ({ setActiveSection }) => {
  const navLinks = ['Home', 'Menu', 'Filter', 'About Us', 'Contact Us'];

  return (
    <nav className="navbar">
      <h2 className="navbar-logo">eShop</h2>
      <ul className="navbar-links">
        {navLinks.map((link) => (
          <li 
            key={link} 
            onClick={() => setActiveSection(link.toLowerCase())} 
            className="navbar-item"
          >
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;