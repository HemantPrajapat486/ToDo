import { useContext } from "react";
import UserContext from "../Context/UserContext";


const CardForm = () => {

  const {loggedInUser} = useContext(UserContext);

  if(!loggedInUser){
    // alert("Please log in and then add a task.");
    return null;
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

                  <select className="form-select" id="status" name="status">
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-success w-100">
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

export default CardForm;
