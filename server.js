const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 4000;

// Middleware to parse JSON
app.use(express.json());

// MongoDB Atlas connection string
const mongoURI ="mongodb+srv://mansimatrol:Mansi_2007@cluster0.pqlld1z.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Connect to MongoDB
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

// Test route (GET /)3
app.get("/", (req, res) => {
  res.send("🚀 API is working fine");
});

// Mount user routes
const userRoutes = require("./routes/userRoutes");
app.use("/api", userRoutes);

// Start the server
app.listen(PORT, () => {
  console.log( '🚀Server running on http:}');

});