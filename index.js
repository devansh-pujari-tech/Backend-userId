require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ==============================
// 🔹 MIDDLEWARE
// ==============================
app.use(cors());
app.use(express.json());

// ==============================
// 🔹 IMPORT CONTROLLER
// ==============================
const taskController = require("./controllers/task.controller");

// ==============================
// 🔹 DUMMY AUTH MIDDLEWARE
// (IMPORTANT FOR req.user.id)
// ==============================
app.use((req, res, next) => {
  // fake user for testing
  req.user = { id: "64f000000000000000000001" };
  next();
});

// ==============================
// 🔹 ROUTES (DIRECT)
// ==============================

// Create task
app.post("/tasks", taskController.createTask);

// Get all tasks (with cache)
app.get("/tasks", taskController.getTasks);

// Get single task
app.get("/tasks/:id", taskController.getTaskById);

// Update task
app.patch("/tasks/:id", taskController.updateTask);

// Delete task
app.delete("/tasks/:id", taskController.deleteTask);

// Test route
app.get("/", (req, res) => {
  res.send("🚀 API is running...");
});

// ==============================
// 🔹 DATABASE CONNECTION
// ==============================
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.log("❌ DB Error:", err.message);
  });
