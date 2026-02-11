import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  type User,
} from "../services/userService";

export default function Users() {
  const { token } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", role: "", password: "" });

  useEffect(() => {
    if (!token) return;
    const fetchUsers = async () => {
      setLoading(true);
      const data = await getUsers(token);
      setUsers(data);
      setLoading(false);
    };
    fetchUsers();
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    if (editingUser) {
      const updated = await updateUser(editingUser.id, formData, token);
      setUsers(users.map(u => (u.id === updated.id ? updated : u)));
      setEditingUser(null);
    } else {
      const newUser = await createUser(formData, token);
      setUsers([...users, newUser]);
    }

    setFormData({ name: "", email: "", role: "", password: "" });
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role, password: user.password });
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    if (!confirm("¿Seguro que deseas eliminar este usuario?")) return;
    await deleteUser(id, token);
    setUsers(users.filter(u => u.id !== id));
  };

  if (loading) return <p className="text-center py-10">Cargando usuarios...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Usuarios</h1>

      {/* Formulario de creación/edición */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl shadow-md mb-6 flex gap-4 flex-wrap"
      >
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          value={formData.name}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg flex-1 min-w-[200px]"
        />
        <input
          type="email"
          name="email"
          placeholder="Correo"
          value={formData.email}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg flex-1 min-w-[200px]"
        />
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg flex-1 min-w-[200px]"
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg min-w-[120px]"
        >
          <option value="">Selecciona rol</option>
          <option value="Admin">Admin</option>
          <option value="User">Usuario</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {editingUser ? "Actualizar" : "Crear"}
        </button>
        {editingUser && (
          <button
            type="button"
            onClick={() => {
              setEditingUser(null);
              setFormData({ name: "", email: "", role: "", password: "" });
            }}
            className="bg-gray-300 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-400 transition"
          >
            Cancelar
          </button>
        )}
      </form>

      {/* Tabla */}
      <table className="w-full border-collapse bg-white rounded-xl shadow-md overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Nombre</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Rol</th>
            <th className="p-3 text-left">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map(user => (
              <tr key={user.id} className="border-t">
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.role}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => handleEdit(user)}
                    className="text-blue-600 hover:underline"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="text-red-600 hover:underline"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center p-4 text-gray-500">
                No hay usuarios registrados
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
