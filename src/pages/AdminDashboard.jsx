// src/pages/AdminDashboard.jsx
import React, { useState } from "react";
import "../styles/AdminDashboard.css";
import CarFormModal from "../components/CarFormModal";

export default function AdminDashboard() {
  const [cars, setCars] = useState([
    {
      id: 1,
      name: "Tesla Model S",
      description: "Electric luxury sedan.",
      image: "/assets/cars/tesla-model-s.jpg",
      detailTitle: "Tesla Model S - Full Overview",
      fullDetail: "This is a detailed blog-style description about Tesla Model S..."
    },
    {
      id: 2,
      name: "BMW M3",
      description: "High-performance sports sedan.",
      image: "/assets/cars/bmw-m3.jpg",
      detailTitle: "BMW M3 - Full Overview",
      fullDetail: "This is a detailed blog-style description about BMW M3..."
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const handleDelete = (id) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  const handleEdit = (car) => {
    setEditingCar(car);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingCar(null);
    setIsModalOpen(true);
  };

  const handleSave = (carData) => {
    if (editingCar) {
      // Edit mode → update car
      setCars(cars.map((c) => (c.id === editingCar.id ? { ...c, ...carData, id: editingCar.id } : c)));
    } else {
      // Add new car
      setCars([...cars, { id: Date.now(), ...carData }]);
    }
    setIsModalOpen(false); // ✅ close modal after save
    setEditingCar(null);
  };

  return (
    <section className="admin-dashboard">
      <div className="admin-header">
        <h2 className="admin-heading">Manage Cars</h2>
        <button className="btn-add" onClick={handleAdd}>
          + Add New Car
        </button>
      </div>

      <table className="cars-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Car Name</th>
            <th>Summary</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.id}>
              <td>{car.id}</td>
              <td>{car.name}</td>
              <td>{car.description}</td>
              <td>
                <img src={car.image} alt={car.name} className="table-img" />
              </td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(car)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(car.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      <CarFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)} // ✅ Cancel button works now
        onSave={handleSave}
        initialData={editingCar}
      />
    </section>
  );
}
