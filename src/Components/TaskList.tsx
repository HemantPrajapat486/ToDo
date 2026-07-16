import TodoCard from "./TodoCard";
import { useContext } from "react";
import TaskContext from "../Context/TaskContext";
import UserContext from "../Context/UserContext";

const TaskList = () => {

    const { tasks } = useContext(TaskContext);

    const {loggedInUser} = useContext(UserContext)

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
        {loggedInUser &&
            tasks.map((task) => (
                <TodoCard key={task.taskId} task={task} />
            ))
        }

    </>
  )
}

export default TaskList