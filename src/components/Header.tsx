import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user } = useAuth()

  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center border-b">
      <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">👋 { user?.name || "Guest" }</span>
      </div>
    </header>
  );
}
