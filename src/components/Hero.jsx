
import React from "react";
import { motion } from "framer-motion";
import "../styles/Hero.css"; 

export default function Hero() {
  return (
    <section className="hero">
      {/* Glass overlay */}
      <div className="hero-overlay">
        <div className="hero-content">
          
          {/* Heading Animation */}
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Welcome to <span className="highlight">Apex Rider</span>
          </motion.h1>

          {/* Subtitle Animation */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Explore our collection of luxury and performance cars designed for the future.
          </motion.p>

          {/* Buttons Animation */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a href="#cars" className="btn btn-primary">
              Explore Cars
            </a>
            <a href="#about" className="btn btn-secondary">
              About Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
