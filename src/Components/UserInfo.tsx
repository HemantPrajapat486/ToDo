import type { Form } from "../Types";

interface UserInfoProps {
  user: Form | null;
}

const UserInfo = ({ user }: UserInfoProps) => {

  // Hide component if no user is logged in
  if (!user) {
    return null;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">User Information</h2>

      <table className="table table-bordered table-striped">
        <tbody>
          <tr>
            <th>Name</th>
            <td>{user.name}</td>
          </tr>

          <tr>
            <th>Username</th>
            <td>{user.username}</td>
          </tr>

          <tr>
            <th>Email</th>
            <td>{user.email}</td>
          </tr>

          <tr>
            <th>Phone</th>
            <td>{user.phone}</td>
          </tr>

          <tr>
            <th>Company</th>
            <td>{user.company}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default UserInfo;