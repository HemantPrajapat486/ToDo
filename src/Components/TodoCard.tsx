import { useContext} from "react";
import TaskContext from "../Context/TaskContext";
import type { Task } from "../Types";
import { useNavigate } from "react-router-dom";

interface TodoCardProps {
  task: Task;
}

const TodoCard = ({ task }: TodoCardProps) => {

  const { editingTask, deleteTask , setEditingTask } = useContext(TaskContext);

  const navigate = useNavigate();
  
  const handleDeleteTask = () => {
    deleteTask(task.taskId);
    navigate('/');
  };

  const handleEditTask = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // console.log("Inside Editing task:");
    navigate('/add-task');
    // console.log("Editing task:", task);
    setEditingTask(editingTask);
    console.log("Editing task:", editingTask);
    console.log("before navigation");
    
    navigate('/add-task');
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-danger";
      case "Medium":
        return "bg-warning text-dark";
      case "Low":
        return "bg-success";
      default:
        return "bg-secondary";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-success";
      case "In Progress":
        return "bg-primary";
      case "Pending":
        return "bg-warning text-dark";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="container my-4 border border-dark rounded">
      <div className="card shadow border-0 rounded-4">

        {/* Header */}
        <div className="card-header bg-white">
          <h4 className="fw-bold mb-0">{task.taskId}. {task.taskName}</h4>
        </div>

        {/* Body */}
        <div className="card-body">

          <p className="text-muted mb-4">
            {task.description}
          </p>

          <div className="row g-3">

            {/* Due Date */}
            <div className="col-12 col-md-4">
              <strong>Last Date:</strong>
              <span className="ms-2">{task.dueDate}</span>
            </div>

            {/* Priority */}
            <div className="col-12 col-md-4">
              <strong>Priority:</strong>

              <span
                className={`badge ms-2 ${getPriorityBadge(task.priority)}`}
              >
                {task.priority}
              </span>
            </div>

            {/* Status */}
            <div className="col-12 col-md-4">
              <strong>Status:</strong>

              <span
                className={`badge ms-2 ${getStatusBadge(task.status)}`}
              >
                {task.status}
              </span>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="card-footer bg-white d-flex justify-content-end gap-2">

          <button className="btn btn-warning" onClick={(e) => handleEditTask(e)}>
            Edit
          </button>

          <button
            className="btn btn-danger"
            onClick={handleDeleteTask}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
};

export default TodoCard;