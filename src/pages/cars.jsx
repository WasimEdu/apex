// src/pages/Cars.jsx
import CarCard from "../components/CarCard";
import cars from "../data/cars";
import "../styles/car.css";

export default function Cars() {
  return (
    <section className="cars-page">
      <h2 className="cars-page-heading">All Cars</h2>
      <div className="cars-page-grid">
        {cars.map((car, index) => (
          <CarCard key={index} car={car} id={index} />
        ))}
      </div>
    </section>
  );
}
