import { useContext, useState } from "react";
import UserContext from "../Context/UserContext";
import { useNavigate } from "react-router-dom";
import TaskContext from "../Context/TaskContext";


const TodoForm = () => {

  const {loggedInUser} = useContext(UserContext);

  const { addTask } = useContext(TaskContext);

  const navigate = useNavigate();

  const [taskData, setTaskData] = useState({
    taskId: "",
    taskName: "",
    description: "",
    dueDate: "",
    priority: "",
    status: ""
  });



  const handleAddTask = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // console.log("Adding task:", taskData);

    addTask(taskData); // Call the addTask function from context to add the task

    // const Tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    // Tasks.push(taskData);
    // localStorage.setItem("tasks", JSON.stringify(Tasks));

    alert("Task added successfully!");
    setTaskData({
      taskId: "",
      taskName: "",
      description: "",
      dueDate: "",
      priority: "",
      status: ""
    });
    
    navigate("/"); // Navigate to the home page after adding the task
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTaskData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };


  if(!loggedInUser){
    // alert("Please log in and then add a task.");
    return (
      <div className="container mt-5">
        <div className="alert alert-warning text-center">
          Please log in to add tasks.
        </div>
      </div>
    );  
  }
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Add New Task</h3>
            </div>

            <div className="card-body">
              <form>

                {/* Task ID */}
                <div className="mb-3">
                  <label htmlFor="taskId" className="form-label">
                    Task ID
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="taskId"
                    name="taskId"
                    placeholder="Enter task ID"
                    value={taskData.taskId}
                    onChange={handleChange}
                  />
                </div>


                {/* Task Name */}
                <div className="mb-3">
                  <label htmlFor="taskName" className="form-label">
                    Task Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="taskName"
                    name="taskName"
                    placeholder="Enter task name"
                    value={taskData.taskName}
                    onChange={handleChange}
                  />
                </div>

                {/* Task Description */}
                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    Description
                  </label>
                  <textarea
                    className="form-control"
                    id="description"
                    name="description"
                    rows={4}
                    placeholder="Enter task description"
                    value={taskData.description}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="row">
                  {/* Due Date */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="dueDate" className="form-label">
                      Last Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="dueDate"
                      name="dueDate"
                      value={taskData.dueDate}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Priority */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="priority" className="form-label">
                      Priority
                    </label>
                    <select
                      className="form-select"
                      id="priority"
                      name="priority"
                      value={taskData.priority}
                      onChange={handleChange}
                    >
                      <option value="">Select Priority</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>

                {/* Status */}
                <div className="mb-4">
                  <label htmlFor="status" className="form-label">
                    Status
                  </label>

                  <select className="form-select" id="status" name="status" value={taskData.status} onChange={handleChange}>
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-success w-100"
                  onClick={handleAddTask}
                >
                  Add Task
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoForm;
