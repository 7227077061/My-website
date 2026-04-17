const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Sample route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Save order (simple version)
app.post("/order", (req, res) => {
  const { items, total } = req.body;

  console.log("Order received:", items, total);

  res.json({
    message: "Order saved successfully",
    items,
    total,
  });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});