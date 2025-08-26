"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TasksList({ tasks, setTasks }) {
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const handleClearAll = () => {
    localStorage.clear();
    setTasks([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 space-y-5"
    >
      <h2 className="text-2xl font-extrabold text-gray-800 text-center tracking-wide">
        ✅ Your Tasks
      </h2>

      {tasks.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-400 text-center italic"
        >
          No tasks yet. Add one above! ✍️
        </motion.p>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {tasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.25 }}
                className="flex justify-between items-center bg-gray-50 p-4 rounded-xl shadow hover:shadow-md transition cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <span
                  className={`${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800 font-medium"
                  }`}
                >
                  {task.title}
                </span>
                <motion.button
                  onClick={() => deleteTask(index)}
                  className="text-red-500 hover:text-red-700 text-lg"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ✖
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {tasks.length > 0 && (
        <motion.button
          onClick={handleClearAll}
          className="w-full mt-4 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition font-semibold tracking-wide"
          whileTap={{ scale: 0.97 }}
        >
          🗑 Clear All
        </motion.button>
      )}
    </motion.div>
  );
}
