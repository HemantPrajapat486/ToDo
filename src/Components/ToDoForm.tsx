import { useContext, useEffect, useState } from "react";
import UserContext from "../Context/UserContext";
import { useNavigate } from "react-router-dom";
import TaskContext from "../Context/TaskContext";

const TodoForm = () => {
  const { loggedInUser } = useContext(UserContext);

  const { updateTask, editingTask, setEditingTask } = useContext(TaskContext);

  useEffect(() => {
    if (editingTask) {
      setTaskData(editingTask);
    }
  }, [editingTask]);

  const { addTask } = useContext(TaskContext);

  const navigate = useNavigate();

  const [taskData, setTaskData] = useState({
    taskId: "",
    taskName: "",
    description: "",
    dueDate: "",
    priority: "",
    status: "",
  });

  const [errors, setErrors] = useState({
    taskId: "",
    taskName: "",
    description: "",
    dueDate: "",
    priority: "",
    status: "",
  });

  const validateForm = () => {
    let isValid = true;

    const newErrors = {
      taskId: "",
      taskName: "",
      description: "",
      dueDate: "",
      priority: "",
      status: "",
    };

    // Task ID
    if (!taskData.taskId.trim() || !/^[0-9]+$/.test(taskData.taskId)) {
      newErrors.taskId = "Task ID is required and it must be number";
      isValid = false;
    }

    // Task Name
    if (!taskData.taskName.trim()) {
      newErrors.taskName = "Task Name is required";
      isValid = false;
    } else if (!/^[A-Za-z\s]+$/.test(taskData.taskName)) {
      newErrors.taskName = "Task Name should contain only letters";
      isValid = false;
    }

    // Description
    if (!taskData.description.trim()) {
      newErrors.description = "Description is required";
      isValid = false;
    } else if (taskData.description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
      isValid = false;
    }

    // Due Date
    if (!taskData.dueDate) {
      newErrors.dueDate = "Last Date is required";
      isValid = false;
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const selectedDate = new Date(taskData.dueDate);

      if (selectedDate < today) {
        newErrors.dueDate = "Last Date cannot be in the past";
        isValid = false;
      }
    }

    // Priority
    if (!taskData.priority) {
      newErrors.priority = "Please select a priority";
      isValid = false;
    }

    // Status
    if (!taskData.status) {
      newErrors.status = "Please select a status";
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  const handleAddTask = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // console.log("Adding task:");
    // if(editingTask){
    //   console.log(editingTask)
    //   updateTask(taskData);
    //   setEditingTask(taskData);
    // }
    // else{
    //   console.log("Adding New task called:");
    //   addTask(taskData);
    // }

    if (!validateForm()) {
      alert("Please fix the errors in the form before submitting.");
      navigate("/add-task");
      return;
    }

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
      status: "",
    });

    navigate("/"); // Navigate to the home page after adding the task
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setTaskData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Remove error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  if (!loggedInUser) {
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
                  <small className="text-danger">{errors.taskId}</small>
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
                  <small className="text-danger">{errors.taskName}</small>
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
                  <small className="text-danger">{errors.description}</small>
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
                    <small className="text-danger">{errors.dueDate}</small>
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
                    <small className="text-danger">{errors.priority}</small>
                  </div>
                </div>

                {/* Status */}
                <div className="mb-4">
                  <label htmlFor="status" className="form-label">
                    Status
                  </label>

                  <select
                    className="form-select"
                    id="status"
                    name="status"
                    value={taskData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <small className="text-danger">{errors.status}</small>
                </div>

                <button
                  type="submit"
                  className="btn btn-success w-100"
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
