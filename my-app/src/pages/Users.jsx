import { Link, Outlet, useLoaderData } from "react-router-dom";
import { getUsers } from "../data";

export function usersLoader() {
  return getUsers();
}

export default function Users() {
  const users = useLoaderData();

  return (
    <div>
      <h2>Users List (Local Data)</h2>
      {users.map(user => (
        <p key={user.id}>
          <Link to={`${user.id}`}>{user.name}</Link>
        </p>
      ))}
      <Outlet />
    </div>
  );
}