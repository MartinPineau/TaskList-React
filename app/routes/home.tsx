import type { Route } from "./+types/home";
import { useState } from "react";
import TaskInput from "../components/TaskInput";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Ma Todo List" },
    {
      name: "description",
      content: "Lab 3: React Formulaires et Communication",
    },
  ];
}

type Task = {
  id: string;
  text: string;
};

let taskIdCounter = 0;
const generateTaskId = () => {
  taskIdCounter += 1;
  return taskIdCounter.toString();
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {
    setTasks([...tasks, { id: generateTaskId(), text }]);
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container">
      <h1 className="text-2xl font-bold mb-4">Ma Todo List</h1>
      <TaskInput onAddTask={addTask} />
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>{task.text}</span>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
