// src/components/CarTable.jsx
import React from "react";

export default function CarTable({ cars, onEdit, onDelete }) {
  return (
    <table className="car-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Summary</th>
          <th>Image</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {cars.length === 0 ? (
          <tr>
            <td colSpan="4" style={{ textAlign: "center" }}>
              No cars added yet.
            </td>
          </tr>
        ) : (
          cars.map((car, index) => (
            <tr key={index}>
              <td>{car.name}</td>
              <td>{car.description}</td>
              <td>
                <img
                  src={car.image}
                  alt={car.name}
                  style={{ width: "100px", borderRadius: "8px" }}
                />
              </td>
              <td>
                <button onClick={() => onEdit(index)}>Edit</button>
                <button onClick={() => onDelete(index)} className="delete-btn">
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
