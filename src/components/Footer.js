import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="contact" className="app-footer">
      <div className="footer-content">
        {/* About Section */}
        <div className="footer-section">
          <h4>About MedenceLegal</h4>
          <p>
            We provide top-tier medico-legal consulting services to law firms,
            insurance companies, and corporate legal departments.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: <a href="mailto:contact@medencelegal.in">contact@medencelegal.in</a></p>
          <p>Phone: <a href="tel:+911234567890">+91 123 456 7890</a></p>
          <p>Address: 123 Legal Lane, New Delhi, India</p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} MedenceLegal | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
