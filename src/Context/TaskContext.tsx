import {createContext} from "react";
import { useState, useEffect } from "react";
import type {TaskContextType , Task} from "../Types";

const TaskContext = createContext<TaskContextType>({} as TaskContextType);

export function TaskProvider({children}: {children: React.ReactNode}) {
    const [tasks, setTasks] = useState(() => {
            // this fn set initial state of tasks from localStorage 
        return JSON.parse(localStorage.getItem("tasks") || "[]");   
    });

    const [editingTask, setEditingTask] = useState<Task | null>(null);

    useEffect(() => {
        // this fn update localStorage whenever tasks state changes
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [editingTask]);

    const addTask = (task: Task) => {
        // const {name , value} = e.target
        // setTasks({
        //     ...tasks,
        //     [name]: value
        // })

        setTasks((prev : Task[]) => [...prev, task]);
    }

    const deleteTask = (taskId: string) => {
        setTasks((prev : Task[]) => prev.filter((task) => task.taskId !== taskId));
    }

    const updateTask = (updatedTask: Task) => {
        setTasks((prev : Task[]) => prev.map((task) => task.taskId === updatedTask.taskId ? updatedTask : task));
    }

    return (
        <TaskContext.Provider value={{ tasks, setTasks, addTask, deleteTask, updateTask , editingTask, setEditingTask }}>
            {children}
        </TaskContext.Provider>
    );
}


export default TaskContext;