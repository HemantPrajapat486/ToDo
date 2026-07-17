import { createContext } from "react";
import { useState, useEffect } from "react";
import type { TaskContextType, Task } from "../Types";

const TaskContext = createContext<TaskContextType>({} as TaskContextType);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  const addTask = (task: Task) => {
    setTasks((prev: Task[]) => [...prev, task]);
  };

  const deleteTask = (taskId: string) => {
    setTasks((prev: Task[]) => prev.filter((task) => task.taskId !== taskId));
  };

  const updateTask = (updatedTask: Task) => {
    setTasks((prev: Task[]) =>
      prev.map((task) =>
        task.taskId === updatedTask.taskId ? updatedTask : task,
      ),
    );
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{ tasks, setTasks, addTask, deleteTask, updateTask }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export default TaskContext;
