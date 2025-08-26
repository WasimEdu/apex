const API_URL = "http://localhost:5000/api/cars";

export const fetchCars = async () => {
  const res = await fetch(API_URL);
  return await res.json();
};

export const addCarAPI = async (car) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(car),
  });
  return await res.json();
};

export const editCarAPI = async (id, car) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(car),
  });
  return await res.json();
};

export const deleteCarAPI = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return await res.json();
};
