import { Outlet } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </div>
  );
}
