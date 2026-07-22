import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { FaCheckCircle, FaRegCircle, FaTasks, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Colours from "./Colours";
import Task from "./Task";
import useAuthContext from "../hooks/useAuthContext";

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [color, setColor] = useState("gray");
  const [editTask, setEditTask] = useState(null);
  const { user } = useAuthContext();

  // API_URL
  const API_URl = "http://localhost:3000/api/v1";

  // Fetch The Tasks

  const fetchTasks = async () => {
    if (!user) {
      setTasks([]);
      return;
    }

    try {
      const res = await axios.get(API_URl, { withCredentials: true });
      const data = res.data.tasks;

      setTasks(data || []);
    } catch (error) {
      console.error("Error fetching tasks", error);
    }
  };

  // @ useEffect
  useEffect(() => {
    fetchTasks();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!task) {
        toast.error("You must write a task", {
          style: {
            background: "#030712",
            color: "tomato",
            fontSize: "16px",
            orderRadius: "8px",
          },
        });
        return;
      }

      if (editTask) {
        await axios.put(
          `${API_URl}/${editTask}`,
          {
            task,
            color,
          },
          { withCredentials: true },
        );
      } else {
        await axios.post(
          API_URl,
          {
            task: task,
            color: color,
            taskDone: false,
          },
          { withCredentials: true },
        );
      }

      setTask("");
      setColor("gray");
      setEditTask(null);
      fetchTasks();
    } catch (e) {
      console.error("Error creating/updating task", e);
    }
  };
  const handleDelete = async (id) => {
    try {
      if (window.confirm("Are you sure?")) {
        await axios.delete(`${API_URl}/${id}`, { withCredentials: true });
        fetchTasks();
      }
    } catch (error) {
      console.error("Error deleting task", error);
    }
  };
  const handleEdit = (task) => {
    setTask(task.task);
    setEditTask(task._id);
    setColor(task.color || "gray");
  };

  const handleDone = async (task) => {
    try {
      await axios.put(
        `${API_URl}/${task._id}`,
        {
          taskDone: !task.taskDone,
        },
        { withCredentials: true },
      );
      fetchTasks();
    } catch (error) {
      console.error("Error Updating Task", error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-900 px-4 py-8 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto w-full max-w-5xl">
        {/* Container */}
        <div className="w-full">
          {/* Header */}
          <div className="flex h-fit w-full flex-col gap-4 rounded-xl bg-gray-800 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              {/* Left */}
              <h1 className="mb-2 text-2xl sm:text-3xl">
                {user?.name || "User"}
              </h1>
              <p className="text-sm text-gray-300 sm:text-base">
                Use this app to remember whatever you want to do
              </p>
            </div>
            {/* Right */}
            <div className="text-4xl text-gray-400 sm:text-5xl">
              <FaTasks />
            </div>
          </div>
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-3 flex w-full flex-col gap-3 rounded-xl bg-gray-800 p-4 sm:p-5 lg:flex-row lg:items-center lg:gap-5"
          >
            <input
              type="text"
              placeholder="write your task here..."
              className="w-full rounded-md bg-gray-900 px-3 py-2 outline-0"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            {/* Colors */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              {/* Red */}
              <Colours
                name={"color"}
                value={"red"}
                checked={color === "red"}
                color={color}
                onChange={(e) => setColor(e.target.value)}
                bgColor={"bg-red-500"}
              />
              {/* blue */}
              <Colours
                name={"color"}
                value={"blue"}
                checked={color === "blue"}
                color={color}
                onChange={(e) => setColor(e.target.value)}
                bgColor={"bg-blue-500"}
              />
              {/* green */}
              <Colours
                name={"color"}
                value={"green"}
                checked={color === "green"}
                onChange={(e) => setColor(e.target.value)}
                color={color}
                bgColor={"bg-green-500"}
              />
              {/* yellow */}
              <Colours
                name={"color"}
                value={"yellow"}
                checked={color === "yellow"}
                onChange={(e) => setColor(e.target.value)}
                color={color}
                bgColor={"bg-yellow-500"}
              />
              {/* Pink */}
              <Colours
                name={"color"}
                value={"pink"}
                checked={color === "pink"}
                onChange={(e) => setColor(e.target.value)}
                color={color}
                bgColor={"bg-pink-500"}
              />
              {/* gray */}
              <Colours
                name={"color"}
                value={"gray"}
                checked={color === "gray"}
                onChange={(e) => setColor(e.target.value)}
                color={color}
                bgColor={"bg-gray-500"}
              />
            </div>
            <button className="rounded-md bg-red-600 p-2 px-4 transition hover:bg-red-700 lg:w-auto">
              {editTask ? "Update" : "Submit"}
            </button>
          </form>
          {/* Tasks */}
          <div className="mt-4 space-y-3">
            {tasks
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
              .map((taskItem) => (
                <Task
                  key={taskItem._id}
                  taskItem={taskItem}
                  Icon={<FaTrash />}
                  Icon2={<FaRegCircle />}
                  Icon3={<FaCheckCircle />}
                  handleDelete={handleDelete}
                  handleDone={handleDone}
                  handleEdit={handleEdit}
                />
              ))}
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Todo;
