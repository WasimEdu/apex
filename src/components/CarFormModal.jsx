// src/components/CarFormModal.jsx
import React, { useState, useEffect } from "react";
import "../styles/CarFormModal.css";

export default function CarFormModal({ isOpen, onClose, onSave, initialData }) {
  const [name, setName] = useState("");
  const [summary, setSummary] = useState("");
  const [detail, setDetail] = useState("");
  const [image, setImage] = useState("");
  const [preview, setPreview] = useState("");

  // Reset form values whenever modal is opened
  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setSummary(initialData.description || ""); // description = summary
      setDetail(initialData.fullDetail || "");
      setImage(initialData.image || "");
      setPreview(initialData.image || "");
    } else {
      setName("");
      setSummary("");
      setDetail("");
      setImage("");
      setPreview("");
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name,
      description: summary, // keep naming consistent with your AdminDashboard
      fullDetail: detail,
      image,
    });
    onClose(); // ✅ close after save
  };

  if (!isOpen) return null; // ✅ only render when open

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{initialData ? "Edit Car" : "Add New Car"}</h2>

        <form className="modal-form" onSubmit={handleSubmit}>
          {/* Car Name */}
          <div className="form-group">
            <label>Car Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Summary</label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              required
            />

            <label>Car Image</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Paste image URL for now"
            />
            {image && <img src={image} alt="Preview" className="image-preview" />}
          </div>

          <div className="form-group full-detail">
            <label>Full Detail</label>
            <textarea
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Write full detail here..."
            ></textarea>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
