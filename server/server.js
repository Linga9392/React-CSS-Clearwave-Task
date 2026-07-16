const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Test API
app.get("/api", (req, res) => {
  res.json({ message: "CleanWave Server Working 🌊" });
});

// Waste Pickup Request
app.post("/api/pickup", (req, res) => {
  const { name, location, wasteType } = req.body;
  console.log("New Pickup:", name, location, wasteType);
  res.json({ success: true, message: "Pickup Request Submitted!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});