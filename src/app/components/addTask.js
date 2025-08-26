"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function AddTask({ tasks, setTasks }) {
  const [task, setTask] = useState("");
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const handleTasks = (e) => {
    e.preventDefault();
    const title = task.trim();
    if (!title) return;

    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };

    const updatedTasks = [...safeTasks, newTask];
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    if (typeof setTasks === "function") {
      setTasks(updatedTasks);
    }

    setTask("");
  };

  return (
    <motion.form
      onSubmit={handleTasks}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-white p-4 rounded-xl shadow-lg border border-gray-200"
      aria-label="Add task form"
    >
      <input
        aria-label="Task title"
        type="text"
        placeholder="✍ Add a new task..."
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition font-semibold w-full sm:w-auto"
      >
        ➕ Add
      </motion.button>
    </motion.form>
  );
}
