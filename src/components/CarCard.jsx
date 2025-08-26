// src/components/CarCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/CarCard.css";

export default function CarCard({ car, index }) {
  if (!car) return null;

  return (
    <div className="feature-card">
      <img src={car.image} alt={car.name} className="feature-icon" />
      <h3>{car.name}</h3>
      <p>{car.description}</p>

      <Link to={`/cars/${index}`} className="btn-know-more">
        Know More
      </Link>
    </div>
  );
}
