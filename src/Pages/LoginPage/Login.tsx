import { useState, useContext } from "react";
import type { Form, LoginForm } from "../../Types";
import UserContext from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";

interface LoginErrors {
  username: string;
  email: string;
  password: string;
}

const Login = () => {

  const navigate = useNavigate();

  const { setLoggedInUser } = useContext(UserContext);
  const initialLogin: LoginForm = {
    username: "",
    email: "",
    password: "",
  };

  const [login, setLogin] = useState<LoginForm>(initialLogin);

  const [errors, setErrors] = useState<LoginErrors>({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setLogin((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateLoginForm = () => {
    const newErrors: LoginErrors = {
      username: "",
      email: "",
      password: "",
    };

    let isValid = true;

    if (!login.username.trim()) {
      newErrors.username = "Username is required";
      isValid = false;
    }

    if (!login.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!login.password.trim() || login.password.length < 6) {
      newErrors.password = "Password is required and must be at least 6 characters";
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  const handleLoginForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateLoginForm()) {
      alert("Please fill in all required fields correctly.");
      return;
    }

    const users: Form[] = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.length === 0) {
      alert("No registered users found.");
      return;
    }

    const user = users.find(
      (u) =>
        u.username === login.username &&
        u.email === login.email &&
        u.password === login.password,
    );

    if (!user) {
      alert("Invalid Username, Email or Password");
      return;
    }

    alert("Login Successful");

    setLoggedInUser(user);

    setLogin(initialLogin);

    localStorage.setItem("loggedInUser" , JSON.stringify(user))

    navigate("/" , {replace:true});
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
          <form
            className="border rounded shadow p-4 bg-white"
            onSubmit={handleLoginForm}
          >
            <div className="text-end">
              <button
                type="button"
                className="btn-close"
                onClick={() => navigate("/")}
              ></button>
            </div>

            <h2 className="text-center mb-4">Login</h2>

            <div className="mb-3">
              <label className="form-label">Username</label>

              <input
                type="text"
                className="form-control"
                name="username"
                value={login.username}
                placeholder="Enter Username"
                onChange={handleChange}
              />

              <small className="text-danger">{errors.username}</small>
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>

              <input
                type="email"
                className="form-control"
                name="email"
                value={login.email}
                placeholder="Enter Email"
                onChange={handleChange}
              />

              <small className="text-danger">{errors.email}</small>
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>

              <input
                type="password"
                className="form-control"
                name="password"
                value={login.password}
                placeholder="Enter Password"
                onChange={handleChange}
              />

              <small className="text-danger">{errors.password}</small>
            </div>

            <button type="submit" className="btn btn-primary w-100 mt-3">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
