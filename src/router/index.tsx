import App from "../App";
import Issues from "../pages/Issues";
import Login from "../pages/Login";
import Projects from "../pages/Projects";
import Users from "../pages/Users";

import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "../components/ProtectedRoute";

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },

  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <App />,
        children: [
          { path: "/issues", element: <Issues /> },
          { path: "/projects", element: <Projects /> },
          { path: "/users", element: <Users /> },
          { path: "*", element: <Navigate to="/projects" replace /> },
        ],
      },
    ],
  },

  { path: "*", element: <Login /> },
]);
