import { NavLink, Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>My React App</h1>
      <nav>
        <NavLink to="/" style={{ marginRight: 10 }}>Home</NavLink>
        <NavLink to="/users" style={{ marginRight: 10 }}>Users</NavLink>
        <NavLink to="/add-user">Add User</NavLink>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}