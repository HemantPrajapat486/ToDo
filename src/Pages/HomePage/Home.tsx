import UserContext from "../../Context/UserContext";
import { useContext } from "react";
import "./Home.css";
import TaskList from "../../Components/TaskList";
import AddTaskButton from "../../Components/AddTaskButton";

const Home = () => {
  const { loggedInUser } = useContext(UserContext);

  return (
    <>
      {loggedInUser ? (
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <h1 className="display-5 fw-bold mb-3">
                Welcome back, {loggedInUser.username}!
              </h1>

              <p className="lead text-muted">
                Manage your tasks efficiently and stay organized with our
                user-friendly interface. Start adding tasks to your list now!
              </p>
              <TaskList />
              <AddTaskButton />
            </div>
          </div>
        </div>
      ) : (
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <h1 className="display-5 fw-bold mb-3">Welcome to My Todo App</h1>

              <p className="lead text-muted">
                Manage your tasks efficiently and stay organized with our
                user-friendly interface. Sign up or log in to get started!
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
