import TodoCard from "./TodoCard";
import { useContext } from "react";
import TaskContext from "../Context/TaskContext";

const TaskList = () => {

    const { tasks } = useContext(TaskContext);

    // const taskData = JSON.parse(localStorage.getItem("tasks") || "[]");

    // if(taskData.length === 0){
    //     return (
    //         <div className="container mt-5">
    //             <div className="alert alert-info text-center">
    //                 No tasks available. Please add a task.
    //             </div>
    //         </div>
    //     );
    // }   

  return (
    <>
        {
            tasks.map((task) => (
                <TodoCard key={task.taskId} task={task} />
            ))
        }

    </>
  )
}

export default TaskList