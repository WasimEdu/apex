// src/pages/CarDetail.jsx
import { useParams, Link } from "react-router-dom";
import cars from "../data/cars";
import "../styles/CarDetail.css";

export default function CarDetail() {
  const { id } = useParams();
  const car = cars[id];

  if (!car) {
    return (
      <div className="car-detail-container">
        <h2>Car not found</h2>
        <Link to="/cars" className="back-link">← Back</Link>
      </div>
    );
  }

  return (
    <div className="car-detail-container">
      <img src={car.image} alt={car.name} className="car-detail-image" />
      <h1 className="car-detail-title">{car.name}</h1>
      <p className="car-detail-summary">{car.description}</p>

      {/* Later admin will add this full detail from dashboard */}
      <div className="car-detail-full">
        <h2>Full Details</h2>
        <p>
          {car.fullDetail ||
            "This is a placeholder for the full blog-style detail. Once the admin adds it, the content will appear here."}
        </p>
      </div>

      <Link to="/" className="back-link">← Back to Home</Link>
    </div>
  );
}
