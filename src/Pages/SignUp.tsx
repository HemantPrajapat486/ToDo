import { useState } from "react";
import type { Form } from "../Types";
import { useNavigate } from "react-router-dom";

interface FormErrors {
  name: string;
  username: string;
  email: string;
  password: string;
  phone: string;
  company: string;
}

const SignUp = () => {

  const navigate = useNavigate();

  const initialForm: Form = {
    name: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    company: "",
  };

  const [form, setForm] = useState<Form>(initialForm);

  const [errors, setErrors] = useState<FormErrors>({
    name: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    company: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateSignUpForm = () => {
    const newErrors: FormErrors = {
      name: "",
      username: "",
      email: "",
      password: "",
      phone: "",
      company: "",
    };

    let isValid = true;

    // Name
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    // Username
    if (!form.username.trim()) {
      newErrors.username = "Username is required";
      isValid = false;
    }

    // Email
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid Email";
      isValid = false;
    }

    // Password
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    // Phone
    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required";
      isValid = false;
    } else if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Phone must be 10 digits";
      isValid = false;
    }

    // Company
    if (!form.company.trim()) {
      newErrors.company = "Company is required";
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateSignUpForm()) {
      return;
    }

    const users: Form[] = JSON.parse(localStorage.getItem("users") || "[]");

    // Duplicate Username or Email
    const userExists = users.some(
      (user) => user.username === form.username || user.email === form.email,
    );

    if (userExists) {
      alert("Username or Email already exists");
      return;
    }

    users.push(form);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");

    setForm(initialForm);

    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
          <form
            className="container mt-4 border p-4"
            onSubmit={handleFormSubmit}
          >
            <div className="text-end">
              <button
                type="button"
                className="btn-close"
                onClick={() => navigate("/")}
              ></button>
            </div>

            <div className="mb-3">
              <label className="form-label">Name</label>

              <input
                type="text"
                className="form-control"
                name="name"
                value={form.name}
                placeholder="Enter your name"
                onChange={handleChange}
              />

              <small className="text-danger">{errors.name}</small>
            </div>

            <div className="mb-3">
              <label className="form-label">Username</label>

              <input
                type="text"
                className="form-control"
                name="username"
                value={form.username}
                placeholder="Enter your username"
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
                value={form.email}
                placeholder="Enter your email"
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
                value={form.password}
                placeholder="Enter your password"
                onChange={handleChange}
              />

              <small className="text-danger">{errors.password}</small>
            </div>

            <div className="mb-3">
              <label className="form-label">Phone</label>

              <input
                type="tel"
                className="form-control"
                name="phone"
                value={form.phone}
                placeholder="Enter your phone"
                onChange={handleChange}
              />

              <small className="text-danger">{errors.phone}</small>
            </div>

            <div className="mb-3">
              <label className="form-label">Company</label>

              <input
                type="text"
                className="form-control"
                name="company"
                value={form.company}
                placeholder="Enter your company"
                onChange={handleChange}
              />

              <small className="text-danger">{errors.company}</small>
            </div>

            <button type="submit" className="btn btn-primary w-100"
                onClick={() => navigate("/login")}>
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
