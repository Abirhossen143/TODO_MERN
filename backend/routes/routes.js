const express = require("express");

const router = express.Router();
const {
  getAllTask,
  getSingleTask,
  createTask,
  UpdateTask,
  deleteTask,
} = require("../controllers/controller");
const { authMiddleware } = require("../middleware/authMiddleware");

// Get all task
router.get("/", authMiddleware, getAllTask);

// Get a single Task
router.get("/:id", authMiddleware, getSingleTask);

// Post Create Task
router.post("/", authMiddleware, createTask);

// @ PUT (update a single task and whole task)
router.put("/:id", authMiddleware, UpdateTask);

// @ Delete Task
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;
