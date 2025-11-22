// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Routes
import contactRoutes from "./Routes1/contactRoutes.js";
import productRoutes from "./Routes1/productRoutes.js";
import authRoutes from "./Routes1/authRoutes.js";

// Middleware
import { auth } from "./Middleware/authMiddleware.js";

dotenv.config();

const app = express(); // create express app

// Middlewares
app.use(cors());
app.use(express.json()); // parse JSON bodies
app.use("/uploads", express.static("uploads")); // serve static files

// API Routes
app.use("/api/contact", contactRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

// Example Protected Route
app.get("/api/protected", auth, (req, res) => {
  res.json({ msg: "You are authorized", user: req.user });
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
