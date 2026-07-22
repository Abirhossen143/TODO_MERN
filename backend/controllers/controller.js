const Task = require("../models/task.model");

// @ Get All Tasks

const getAllTask = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({ tasks });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// @ Get a Single task

const getSingleTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task Not Found" });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @ POST (Create a new Task)
const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(200).json(task);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
// @ PUT (update a single task & whole task)

const UpdateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { task, color, taskDone } = req.body;

    const updateData = {
      ...(task !== undefined && { task }),
      ...(color !== undefined && { color }),
      ...(taskDone !== undefined && { taskDone }),
    };

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updateData,
      {
        new: true,
      },
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task Not Found" });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @ Delete(Delete task)
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllTask,
  getSingleTask,
  createTask,
  UpdateTask,
  deleteTask,
};
