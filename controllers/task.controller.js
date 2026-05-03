const Task = require("../models/task.model");
let cache = {
  data: null,
  timestamp: null,
};

//CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, status, priority } = req.body;
    const newTask = await Task.create({
      title,
      status,
      priority,
      userId: req.user.id,
    });
    cache.data = null;
    res.status(201).json({
      message: "Task created successfully",
      data: newTask,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//GET ALL TASKS (WITH CACHE)
exports.getTasks = async (req, res) => {
  try {
    if (cache.data && Date.now() - cache.timestamp < 60000) {
      return res.json({
        source: "cache",
        data: cache.data,
      });
    }
    const tasks = await Task.find({ userId: req.user.id });

    //store in cache
    cache.data = tasks;
    cache.timestamp = Date.now();
    res.json({
      source: "database",
      data: tasks,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//GET SINGLE TASK
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true },
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    // ❌ Clear cache
    cache.data = null;

    res.json({
      message: "Task updated",
      data: updatedTask,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ==============================
// ✅ DELETE TASK
// ==============================
exports.deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    // ❌ Clear cache
    cache.data = null;

    res.json({
      message: "Task deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
