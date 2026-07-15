import { useNavigate } from "react-router-dom";


const NotFound = () => {

    const navigate = useNavigate();

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow text-center p-5">
            <h1 className="display-1 text-danger fw-bold">404</h1>

            <h2 className="mb-3">Page Not Found</h2>

            <p className="text-muted mb-4">
              Sorry, the page you are looking for doesn't exist or has been
              moved.
            </p>

            <button className="btn btn-primary" onClick={() => navigate("/")}>
              Go to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
