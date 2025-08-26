import React from "react";
import "../styles/About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <h1>Apex Cars</h1>
        <p>Driving Innovation. Delivering Excellence.</p>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <div className="mission-img">
          <img src={missionImg} alt="Our Mission" />
        </div>
        <div className="mission-text">
          <h2>Our Mission</h2>
          <p>
            At Apex Cars, we aim to redefine the automotive experience by providing
            luxury, performance, and innovation in every vehicle.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>Quality</h3>
            <p>We ensure top-notch performance and craftsmanship.</p>
          </div>
          <div className="value-card">
            <h3>Innovation</h3>
            <p>Constantly bringing cutting-edge technology to our cars.</p>
          </div>
          <div className="value-card">
            <h3>Customer Focus</h3>
            <p>Delivering a seamless and personalized experience.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
