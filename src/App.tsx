import NavBar from "./Components/NavBar"
import { useState } from "react";
import type { Form } from "./Types";
import UserInfo from "./Components/UserInfo";
import CardForm from "./Components/CardForm";
import CardHeading from "./Components/CardHeading";
const App = () => {

  const [loggedInUser, setLoggedInUser] = useState<Form | null>(null);

  return (
    <>
      <div>
        <NavBar setLoggedInUser={setLoggedInUser} />
      </div>
      <UserInfo user={loggedInUser} />
      <CardHeading />
      <CardForm />
    </>
    
  )
}

export default App
