import { useState } from "react";

export default function InquiryForm({ carId }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    // send to backend via API Later
    console.log("Form submitted:", { carId, ...form });
    alert("Inquiry submitted!");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <h2>Inquiry Form</h2>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" />
      <button type="submit">Submit</button>
    </form>
  );
}
