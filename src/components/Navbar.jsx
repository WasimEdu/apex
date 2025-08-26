
import "../styles/Navbar.css";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        {/* Logo Left */}
        <NavLink to="/" className="brand">
          <span className="brand-text">Apex Rider</span>
        </NavLink>

        {/* Menu Center */}
        <ul className="menu">
          <li><NavLink to="/" className="nav-link">Home</NavLink></li>
          <li><NavLink to="/cars" className="nav-link">Cars</NavLink></li>
          <li><NavLink to="/about" className="nav-link">About Us</NavLink></li>
          <li><NavLink to="/inquiry" className="nav-link">Inquiry</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}
