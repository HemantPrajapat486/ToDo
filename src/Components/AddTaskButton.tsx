import { useNavigate } from "react-router-dom";
function AddTaskButton() {
  const navigate = useNavigate();
  return (
    <>
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6">
            <button
              type="button"
              className="btn btn-success w-100"
              onClick={() => navigate("/add-task")}
            >
              Add Task
            </button>
          </div>
        </div>
        
      </div>
    </>
  );
}

export default AddTaskButton;
