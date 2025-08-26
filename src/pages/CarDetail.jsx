// src/pages/CarDetail.jsx
import { useParams, Link } from "react-router-dom";
import cars from "../data/cars";
import "../styles/CarDetail.css";

export default function CarDetail() {
  const { id } = useParams();
  const car = cars[id];

  if (!car) {
    return (
      <div className="car-detail not-found">
        <h2>Car not found</h2>
        <Link to="/cars" className="back-btn">← Back to Cars</Link>
      </div>
    );
  }

  return (
    <div className="car-detail">
      {/* Banner */}
      <div className="car-banner">
        <img src={car.image} alt={car.name} />
        <div className="banner-overlay">
          <h1>{car.name}</h1>
          <p className="summary">{car.description}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="car-content">
        <h2>About {car.name}</h2>
        <p>
          {/* Placeholder for now, admin will add full blog-like detail later */}
          {car.details || "This is a detailed description about the car. Admin can update this with full blog-style content in the dashboard."}
        </p>

        <Link to="/cars" className="back-btn">← Back to Cars</Link>
      </div>
    </div>
  );
}
