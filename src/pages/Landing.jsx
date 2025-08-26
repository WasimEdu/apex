// src/pages/Landing.jsx
import Hero from "../components/Hero";
import CarCard from "../components/CarCard";
import cars from "../data/cars";
import "../styles/Home.css";

export default function Landing() {
  return (
    <div>
      <Hero />

      <section className="cars-section">
        <h2 className="cars-heading">Our Cars</h2>
        <div className="cars-grid">
        {cars.slice(0, 6).map((car, index) => (
          <CarCard key={index} car={car} />   
        ))}
      </div>
      </section>
    </div>
  );
}

