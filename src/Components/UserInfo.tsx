import UserContext from "../Context/UserContext";
import { useContext } from "react";



const UserInfo = () => {

    const {loggedInUser} = useContext(UserContext);

  // Hide component if no user is logged in
  if (!loggedInUser) {
    console.log("No user is logged in. Hiding UserInfo component.");
    return null;
  }
  // else{
  //   return null;
  // }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">User Information</h2>

      <table className="table table-bordered table-striped">
        <tbody>
          <tr>
            <th>Name</th>
            <td>{loggedInUser.name}</td>
          </tr>

          <tr>
            <th>Username</th>
            <td>{loggedInUser.username}</td>
          </tr>

          <tr>
            <th>Email</th>
            <td>{loggedInUser.email}</td>
          </tr>

          <tr>
            <th>Phone</th>
            <td>{loggedInUser.phone}</td>
          </tr>

          <tr>
            <th>Company</th>
            <td>{loggedInUser.company}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default UserInfo;