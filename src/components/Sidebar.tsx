import { useAuth } from "../context/AuthContext";

import { useNavigate, NavLink } from "react-router-dom";

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
    return (
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between">
        <div>
          <div className="px-6 py-4 text-2xl font-semibold border-b">Issues App</div>

          <nav className="mt-4 flex flex-col space-y-1">
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `px-6 py-2 hover:bg-blue-50 transition ${
                  isActive ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700"
                }`
              }
            >
              Projects
            </NavLink>

            <NavLink
              to="/issues"
              className={({ isActive }) =>
                `px-6 py-2 hover:bg-blue-50 transition ${
                  isActive ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700"
                }`
              }
            >
              Issues
            </NavLink>

            <NavLink
              to="/users"
              className={({ isActive }) =>
                `px-6 py-2 hover:bg-blue-50 transition ${
                  isActive ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700"
                }`
              }
            >
              Users
            </NavLink>
          </nav>
        </div>

        <div className="px-6 py-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full text-left text-sm text-gray-600 hover:text-red-500 transition"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
    )
}