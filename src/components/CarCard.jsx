// src/components/CarCard.jsx
import React from "react";
import "../styles/CarCard.css";
import { Link } from "react-router-dom";

export default function CarCard({ car, id }) {
  if (!car) return null;

  return (
    <div className="feature-card">
      <img src={car.image} alt={car.name} className="feature-icon" />
      <h3>{car.name}</h3>
      <p>{car.description}</p>

      {/* Know More button links to Car Detail */}
      <Link to={`/cars/${id}`} className="know-more-btn">
        Know More
      </Link>
    </div>
  );
}
