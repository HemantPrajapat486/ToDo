import { useState } from "react";
import Login from "./Login";
import SignUp from "./SignUp";
import type { Form } from "../Types";
import "./NavBar.css";

interface NavBarProps {
  setLoggedInUser: React.Dispatch<React.SetStateAction<Form | null>>;
}

const NavBar = ({ setLoggedInUser }: NavBarProps) => {
  const [showForm, setShowForm] = useState<"signup" | "login" | null>(null);

  return (
    <>
      <div className="navbar-container">
        <div className="navbar-heading">
          <h3>My Todo App</h3>
        </div>
        <div className="btns">
          <button
            className="btn btn-primary me-2"
            onClick={() => setShowForm("signup")}
          >
            SignUp
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setShowForm("login")}
          >
            Login
          </button>
        </div>
      </div>

      {showForm === "signup" && <SignUp closeForm={() => setShowForm(null)} />}

      {showForm === "login" && (
        <Login
          closeForm={() => setShowForm(null)}
          setLoggedInUser={setLoggedInUser}
        />
      )}
    </>
  );
};

export default NavBar;
