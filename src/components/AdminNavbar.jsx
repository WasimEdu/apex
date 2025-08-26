// src/components/AdminNavbar.jsx
import { Link, useNavigate } from "react-router-dom";
import "../styles/AdminNavbar.css";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear session (for now, just redirect)
    navigate("/admin/login");
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-logo">Apex Admin</div>
      <ul className="admin-nav-links">
        <li><Link to="/admin/dashboard">Dashboard</Link></li>
        <li><Link to="/admin/dashboard/cars">Manage Cars</Link></li>
      </ul>
      <button onClick={handleLogout} className="logout-btn">Logout</button>
    </nav>
  );
}
