import { createBrowserRouter, RouterProvider } from "react-router-dom";

import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Users, { usersLoader } from "./pages/Users";
import UserDetails, { userLoader } from "./pages/UserDetails";
import AddUser, { addUserAction } from "./pages/AddUser";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "users",
        element: <Users />,
        loader: usersLoader,
        children: [
          { path: ":id", element: <UserDetails />, loader: userLoader },
        ],
      },
      { path: "add-user", element: <AddUser />, action: addUserAction },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
