import NavBar from "./Components/NavBar"
import { useState } from "react";
import type { Form } from "./Types";
import CardForm from "./Components/CardForm";
import CardHeading from "./Components/CardHeading";
import UserContext from "./Context/UserContext";
const App = () => {

  const [loggedInUser, setLoggedInUser] = useState<Form | null>(null);

  return (
    <>
    <UserContext.Provider value={{ loggedInUser, setLoggedInUser }}>
      <div>
        <NavBar/>
      </div>
      <CardHeading />
      <CardForm  />
    </UserContext.Provider>
    </>
    
  )
}

export default App
