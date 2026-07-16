import { useContext, useState} from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import Login from "./Login";
// import SignUp from "./SignUp";
import "./NavBar.css";
import UserContext from "../Context/UserContext";
import HomeButton from "./HomeButton.tsx";

const NavBar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const isProfilePage = location.pathname === "/user-profile";

  const { loggedInUser, setLoggedInUser } = useContext(UserContext);


  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem("loggedInUser");
    navigate("/");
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
              <HomeButton />

              <button
                className="btn btn-success"
                onClick={() => {
                    if(isProfilePage) {
                      navigate("/");
                    } else {
                      navigate("/user-profile");
                    } 
                  }
                }
              >
                {isProfilePage ? "Hide Profile" : "User Profile"}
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
                onClick={() => navigate("/sign-up")}
              >
                Sign Up
              </button>

              <button
                className="btn btn-primary"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>

      </>
  );
};

export default NavBar;
