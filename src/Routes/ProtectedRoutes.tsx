import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../Context/UserContext";

const ProtectedRoute = () => {
  const { loggedInUser } = useContext(UserContext);

  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;