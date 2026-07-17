import { lazy , Suspense} from "react";
import ProtectedRoutes from "./Routes/ProtectedRoutes";


import NavBar from "./Components/NavBar"
import { useState } from "react";
import type { Form } from "./Types";
import UserContext from "./Context/UserContext";
import { Routes, Route} from 'react-router-dom';
import TodoForm from "./Components/ToDoForm";
import AddTaskButton from "./Components/AddTaskButton";
import {TaskProvider} from "./Context/TaskContext";

// import Home from "./Pages/HomePage/Home";
// import SignUp from "./Pages/SignUpPage/SignUp";
// import Login from "./Pages/LoginPage/Login";
// import UserProfile from "./Pages/UserProfilePage/UserProfile";
// import NotFound from "./Pages/NotFoundPage/NotFound";

const Home = lazy(() => import("./Pages/HomePage/Home"))
const SignUp = lazy(() => import("./Pages/SignUpPage/SignUp"))
const Login = lazy(() => import("./Pages/LoginPage/Login"))
const UserProfile = lazy(() => import("./Pages/UserProfilePage/UserProfile"))
const NotFound = lazy(() => import("./Pages/NotFoundPage/NotFound"))


const App = () => {

  const [loggedInUser, setLoggedInUser] = useState<Form | null>(() => {
    const user = localStorage.getItem("loggedInUser");

    return user ? JSON.parse(user) : null ;
  });

  return (
    <>
      <UserContext.Provider value={{ loggedInUser, setLoggedInUser }}>
        <TaskProvider>


          <NavBar/>

          <Suspense fallback={<div className="spinner">Loading...</div>}>

            <Routes>  
        
              <Route path="/" element={<Home/>} />
              <Route path="/sign-up" element={<SignUp/>} />
              <Route path="/login" element={<Login/>} />


              {/*               
              <Route path="/user-profile" element={<UserProfile />} />
              <Route path="/add-task-button" element={loggedInUser ? <AddTaskButton /> : <Home />} />
              <Route path="/add-task" element={loggedInUser ? <TodoForm /> : <Navigate to={'/'} />} /> */}

              <Route element = {<ProtectedRoutes />}>
                <Route path="/user-profile"  element={<UserProfile/>} />
                <Route path="/add-task-button" element={<AddTaskButton />} />
                <Route path="/add-task" element={<TodoForm />} />
              </Route>

              <Route path="*" element={<NotFound />} />

            </Routes>

          </Suspense>


        </TaskProvider>
      </UserContext.Provider>
    </>
    
  )
}

export default App;
