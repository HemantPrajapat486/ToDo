import { useContext, useState } from "react";
import Login from "./Login";
import SignUp from "./SignUp";
import "./NavBar.css";
import UserContext from "../Context/UserContext";
import UserInfo from "./UserInfo";

const NavBar = () => {
  const { loggedInUser, setLoggedInUser } = useContext(UserContext);

  const [showForm, setShowForm] = useState<"signup" | "login" | null>(null);

  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    setLoggedInUser(null);
    setShowProfile(false);
  };

  const handleProfile = () => {
    setShowProfile((prevState) => !prevState);
  };

  return (
    <>
      <div className="navbar-container">
        <div className="navbar-heading">
          <h3>My Todo App</h3>
        </div>
        <div className="btns">
          {/* conditional rendering based on loggedInUser */}
          {loggedInUser ? (
            <>
              <button
                className="btn btn-success"
                onClick={() => {handleProfile()}}
              >
                {showProfile ? "Hide Profile" : "User Profile"}
              </button>

              <button
                className="btn btn-danger"
                onClick={() => {handleLogout()}}
              >
                Logout
              </button>

            </>
          ) : (
            <>
              <button
                className="btn btn-primary me-2"
                onClick={() => setShowForm("signup")}
              >
                Sign Up
              </button>

              <button
                className="btn btn-primary"
                onClick={() => setShowForm("login")}
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>

      {showProfile && <UserInfo />}

      {showForm === "signup" && <SignUp closeForm={() => setShowForm(null)} />}

      {showForm === "login" && <Login closeForm={() => setShowForm(null)} />}
    </>
  );
};

export default NavBar;
