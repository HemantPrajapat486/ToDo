import TodoCard from "./TodoCard";
import { useContext } from "react";
import TaskContext from "../Context/TaskContext";
import UserContext from "../Context/UserContext";

const TaskList = () => {

    const { tasks } = useContext(TaskContext);

    const {loggedInUser} = useContext(UserContext)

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