// src/pages/AdminDashboard.jsx
import React, { useState } from "react";
import CarForm from "../components/CarForm";
import CarTable from "../components/CarTable";
import "../styles/AdminDashboard.css";

export default function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleSaveCar = (car) => {
    if (editingIndex !== null) {
      const updatedCars = [...cars];
      updatedCars[editingIndex] = car;
      setCars(updatedCars);
      setEditingIndex(null);
    } else {
      setCars([...cars, car]);
    }
  };

  const handleEditCar = (index) => {
    setEditingIndex(index);
  };

  const handleDeleteCar = (index) => {
    setCars(cars.filter((_, i) => i !== index));
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <CarForm
        onSave={handleSaveCar}
        editingCar={editingIndex !== null ? cars[editingIndex] : null}
        onCancel={handleCancelEdit}
      />
      <CarTable cars={cars} onEdit={handleEditCar} onDelete={handleDeleteCar} />
    </div>
  );
}
