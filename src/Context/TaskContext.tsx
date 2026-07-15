import {createContext} from "react";
import { useState, useEffect } from "react";
import type {TaskContextType} from "../Types";

const TaskContext = createContext<TaskContextType>({} as TaskContextType);

export function TaskProvider({children}: {children: React.ReactNode}) {
    const [tasks, setTasks] = useState(() => {
            // this fn set initial state of tasks from localStorage 
        return JSON.parse(localStorage.getItem("tasks") || "[]");
    });

    useEffect(() => {
        // this fn update localStorage whenever tasks state changes
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        // const {name , value} = e.target
        // setTasks({
        //     ...tasks,
        //     [name]: value
        // })

        setTasks((prev) => [...prev, task]);
    }

    const deleteTask = (taskId) => {
        setTasks((prev) => prev.filter((task) => task.taskId !== taskId));
    }

    return (
        <TaskContext.Provider value={{ tasks, setTasks, addTask, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
}


export default TaskContext;