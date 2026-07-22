import React from "react";
import { useState } from "react";
const colorStyles = {
  red: {
    text: "text-red-400",
    border: "border-red-400",
  },
  blue: {
    text: "text-blue-500",
    border: "border-blue-500",
  },
  green: {
    text: "text-green-400",
    border: "border-green-400",
  },
  yellow: {
    text: "text-yellow-400",
    border: "border-yellow-400",
  },
  pink: {
    text: "text-pink-500",
    border: "border-pink-500",
  },
  gray: {
    text: "text-gray-300",
    border: "border-gray-300",
  },
};

const Task = ({
  Icon,
  Icon2,
  Icon3,
  taskItem,
  handleDelete,
  handleDone,
  handleEdit,
}) => {
  return (
    <ul className="mt-3 flex w-full flex-col gap-2">
      <li className="flex w-full flex-col gap-4 rounded-xl bg-gray-900 px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:py-5">
        <div className={`min-w-0 flex-1 rounded-md border-l-5 ${colorStyles[taskItem?.color].border} pl-3`}>
          <p
            className={`${!taskItem.taskDone ? "mb-1 text-base sm:text-xl" : "text-base text-gray-400 line-through sm:text-xl"}`}
          >
            {taskItem?.task}
          </p>
          <span className="text-sm text-zinc-400">Created On</span>{" "}
          <span
            className={`text-sm ${colorStyles[taskItem?.color].text} font-bold`}
          >
            {new Date(taskItem?.createdAt).toLocaleDateString("en-US", {
              weekday: "long",
            })}
          </span>{" "}
          <span className={`text-sm ${colorStyles[taskItem?.color].text}`}>
            {new Date(taskItem?.createdAt).toLocaleDateString("en-Us", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}{" "}
            -{" "}
            {new Date(taskItem?.createdAt).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
        {/* Button */}
        <div className="flex items-center gap-2 self-start sm:gap-3 sm:self-auto">
          <button
            onClick={() => handleDelete(taskItem?._id)}
            className="cursor-pointer text-red-500"
          >
            {Icon}
          </button>
          <button
            onClick={() => handleDone(taskItem)}
            className="cursor-pointer text-lg text-gray-400"
          >
            {!taskItem.taskDone ? Icon2 : Icon3}
          </button>
          <button
            onClick={() => handleEdit(taskItem)}
            className="rounded-md bg-red-600 p-2 transition hover:bg-red-700"
          >
            Edit
          </button>
        </div>
      </li>
    </ul>
  );
};

export default Task;
