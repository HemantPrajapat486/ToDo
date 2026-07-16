import NavBar from "./Components/NavBar"
import { useState } from "react";
import type { Form } from "./Types";
import UserContext from "./Context/UserContext";
import Home from "./Pages/HomePage/Home";
import { Routes, Route} from 'react-router-dom';
import SignUp from "./Pages/SignUpPage/SignUp";
import Login from "./Pages/LoginPage/Login";
import TodoForm from "./Components/ToDoForm";
import UserProfile from "./Pages/UserProfilePage/UserProfile";
import AddTaskButton from "./Components/AddTaskButton";
import NotFound from "./Pages/NotFoundPage/NotFound";
// import TodoCard from "./Components/TodoCard";
// import TaskList from "./Components/TaskList";
import {TaskProvider} from "./Context/TaskContext";



const App = () => {

  const [loggedInUser, setLoggedInUser] = useState<Form | null>(null);

  return (
    <>
      <UserContext.Provider value={{ loggedInUser, setLoggedInUser }}>
        <TaskProvider>


          <NavBar/>

          <Routes>  
      
            <Route path="/" element={<Home/>} />
            <Route path="/sign-up" element={<SignUp/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/user-profile" element={<UserProfile />} />
            <Route path="/add-task-button" element={loggedInUser ? <AddTaskButton /> : <Home />} />
            <Route path="/add-task" element={loggedInUser ? <TodoForm /> : <Home />} />

            <Route path="*" element={<NotFound />} />

          </Routes>
          {/* <TodoCard/> */}
          {/* <TaskList/> */}


        </TaskProvider>
      </UserContext.Provider>
    </>
    
  )
}

export default App;
