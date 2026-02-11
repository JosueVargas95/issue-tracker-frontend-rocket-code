import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  type Project,
} from "../services/projectService";

export default function Projects() {
  const { token } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [editing, setEditing] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const data = await getProjects(token);
        setProjects(data);
      } catch (err) {
        console.error(err);
        setError("Error cargando proyectos");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      setLoading(true);
      if (editing) {
        const updated = await updateProject(editing.id, formData, token);
        setProjects(projects.map(p => (p.id === updated.id ? updated : p)));
        setEditing(null);
      } else {
        const created = await createProject(formData, token);
        setProjects([...projects, created]);
      }
      setFormData({ name: "", description: "" });
    } catch (err) {
      console.error(err);
      setError("Error al guardar proyecto");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (project: Project) => {
    setEditing(project);
    setFormData({ name: project.name, description: project.description });
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm("¿Eliminar este proyecto?")) return;
    await deleteProject(id, token);
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Proyectos</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-xl shadow-md mb-6 flex flex-wrap gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Nombre del proyecto"
          value={formData.name}
          onChange={handleChange}
          required
          className="border p-2 rounded-lg flex-1 min-w-[200px]"
        />
        <textarea
          name="description"
          placeholder="Descripción"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded-lg flex-1 min-w-[200px]"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
        >
          {editing ? "Actualizar" : "Crear"}
        </button>
        {editing && (
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setFormData({ name: "", description: "" });
            }}
            className="bg-gray-300 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-400 transition"
          >
            Cancelar
          </button>
        )}
      </form>

      {loading ? (
        <p className="text-center text-gray-600">Cargando proyectos...</p>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : (
        <table className="w-full border-collapse bg-white rounded-xl shadow-md overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Descripción</th>
              <th className="p-3 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {projects.length ? (
              projects.map(p => (
                <tr key={p.id} className="border-t">
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.description}</td>
                  <td className="p-3 flex gap-2">
                    <button onClick={() => handleEdit(p)} className="text-blue-600 hover:underline">
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-600 hover:underline"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="text-center p-4 text-gray-500">
                  No hay proyectos
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
