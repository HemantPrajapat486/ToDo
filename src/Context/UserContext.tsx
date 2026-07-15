import { createContext} from "react";
import type { Form } from "../Types";

interface UserContextType {
  loggedInUser: Form | null;
  setLoggedInUser: (user: Form | null) => void;
}


const UserContext = createContext<UserContextType>({
  loggedInUser: null,
  setLoggedInUser: () => {},
});

export default UserContext;