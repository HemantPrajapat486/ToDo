import { useContext } from "react";
import TaskContext from "../Context/TaskContext";
import type { Task } from "../Types";

interface TodoCardProps {
  task: Task;
}

const TodoCard = ({ task }: TodoCardProps) => {

  const {deleteTask} = useContext(TaskContext);

  const handleDeleteTask = () => {
    deleteTask(task.taskId);
  }
  

  return (
    <div className="container mt-4 border border-dark p-2 rounded">
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">{task.taskName}</h5>

          <span className="badge bg-warning text-dark">Pending</span>
        </div>

        <div className="card-body">
          <p className="card-text">
            {task.description}
          </p>

          <div className="row">
            <div className="col-md-6 mb-2">
              <strong>Last Date:</strong> {task.dueDate}
            </div>

            <div className="col-md-6 mb-2">
              <strong>Priority:</strong>
              <span className="badge bg-danger ms-2">{task.priority}</span>
            </div>

            <div className="col-md-6">
              <strong>Status:</strong>
              <span className="badge bg-warning text-dark ms-2">{task.status}</span>
            </div>
          </div>
        </div>

        <div className="card-footer d-flex justify-content-end gap-2">
          <button className="btn btn-warning">Edit</button>

          <button className="btn btn-danger" onClick={handleDeleteTask}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoCard;
