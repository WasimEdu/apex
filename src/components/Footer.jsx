import React from "react";
import "../styles/Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Left: Logo */}
        <div className="footer-logo-section">
          <h2 className="footer-logo">Apex Rider</h2>
          <p>Luxury and performance redefined.</p>
        </div>

        {/* Center: Quick Links */}
        <div className="footer-links-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Cars</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Inquiry</a></li>
          </ul>
        </div>

        {/* Right: Social Icons */}
        <div className="footer-social-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Apex Rider. All rights reserved.
      </div>
    </footer>
  );
}
