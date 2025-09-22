import React from 'react';
import logo from '../assets/images/image_1.png';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo-container">
          <img src={logo} alt="Medence Legal Logo" className="logo-img" />
        </div>
        <nav className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#faq">FAQs</a>
        </nav>
      </div>
      <div className="header-actions">
        <a href="#book-call" className="book-a-call">
          Book A Call <span className="arrow-icon">↗</span>
        </a>
      </div>
    </header>
  );
};

export default Header;