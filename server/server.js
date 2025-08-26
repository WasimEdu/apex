const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Hardcoded admin (you can later store in DB)
const ADMIN = {
  username: "admin",
  password: "$2a$10$u1OkzJmR.2iR1b0dNT0sHOx6eytrLFrz3aSODt63yMIxiqV4ZCe1y", // "password123" hashed
};

// Login route
app.post("/api/admin/login", async (req, res) => {
  const { username, password } = req.body;

  if (username !== ADMIN.username) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, ADMIN.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Create JWT token
  const token = jwt.sign({ username }, "SECRET_KEY", { expiresIn: "1h" });

  res.json({ token });
});

// Middleware to protect routes
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token.split(" ")[1], "SECRET_KEY");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// Protect car routes
app.post("/api/cars", authMiddleware, async (req, res) => {
  const newCar = new Car(req.body);
  await newCar.save();
  res.json(newCar);
});

app.put("/api/cars/:id", authMiddleware, async (req, res) => {
  const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedCar);
});

app.delete("/api/cars/:id", authMiddleware, async (req, res) => {
  await Car.findByIdAndDelete(req.params.id);
  res.json({ message: "Car deleted" });
});
