
const mongoose = require("mongoose");

const TaskSchema = mongoose.Schema(
  {
    task: {
      type: String,
      required: [true, "This Field is required"],
    },
    taskDone: {
      type: Boolean,
      required: true,
      default: false,
    },
    color: {
      type: String,
      enum: ["red", "blue", "green", "yellow", "pink", "gray"],
      default: "gray",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
const Task = mongoose.model("Task", TaskSchema);

module.exports = Task;
