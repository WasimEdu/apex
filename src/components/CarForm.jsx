// src/components/CarForm.jsx
import React, { useState, useEffect } from "react";

export default function CarForm({ onSave, editingCar, onCancel }) {
  const [car, setCar] = useState({
    name: "",
    description: "",
    image: "",
    fullDetail: "",
  });

  useEffect(() => {
    if (editingCar) {
      setCar(editingCar);
    }
  }, [editingCar]);

  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!car.name || !car.description || !car.image) {
      alert("Name, Summary, and Image are required!");
      return;
    }
    onSave(car);
    setCar({ name: "", description: "", image: "", fullDetail: "" });
  };

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      <h2>{editingCar ? "Edit Car" : "Add Car"}</h2>
      <input
        type="text"
        name="name"
        placeholder="Car Name"
        value={car.name}
        onChange={handleChange}
      />
      <input
        type="text"
        name="description"
        placeholder="Car Summary"
        value={car.description}
        onChange={handleChange}
      />
      <input
        type="text"
        name="image"
        placeholder="Image URL or path"
        value={car.image}
        onChange={handleChange}
      />
      <input
        type="text"
        name="title"
        placeholder="Detail Title (optional)"
        value={car.title || ""}
        onChange={(e) => setCar({ ...car, title: e.target.value })}
      />
      <textarea
        name="fullDetail"
        placeholder="Full Detail (like blog post)"
        rows="6"
        value={car.fullDetail}
        onChange={handleChange}
      ></textarea>
      <div className="form-buttons">
        <button type="submit">{editingCar ? "Update" : "Add"}</button>
        {editingCar && (
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
