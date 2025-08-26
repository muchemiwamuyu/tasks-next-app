"use client";
import { useEffect, useState } from "react";
import AddTask from "./components/addTask";
import TasksList from "./components/TasksList";


export default function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  return (
    <div className="max-w-xl mx-auto space-y-4 p-6">
      <AddTask tasks={tasks} setTasks={setTasks} />
      <TasksList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}