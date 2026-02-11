import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getIssues,
  createIssue,
  updateIssue,
  deleteIssue,
  classifyIssue,
  type Issue,
} from "../services/issueService";
import { getProjects, type Project } from "../services/projectService";
import { getUsers, type User } from "../services/userService";

export default function Issues() {
  const { token } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const [issues, setIssues] = useState<Issue[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Abierto",
    priority: "Media",
    assignedToId: "",
  });
  const [editing, setEditing] = useState<Issue | null>(null);

  // Cargar proyectos
  useEffect(() => {
    if (!token) return;
    const fetchProjects = async () => {
      try {
        const data = await getProjects(token);
        setProjects(data);
        if (data.length) setSelectedProject(data[0].id);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProjects();
  }, [token]);

  // Cargar usuarios
  useEffect(() => {
    if (!token) return;
    const fetchUsers = async () => {
      try {
        const data = await getUsers(token);
        setUsers(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, [token]);

  // Cargar issues del proyecto seleccionado
  useEffect(() => {
    if (!token || !selectedProject) return;
    const fetchIssues = async () => {
      setLoading(true);
      try {
        const data = await getIssues(token);
        setIssues(data.filter(i => i.projectId === selectedProject));
      } catch (err) {
        console.error(err);
        setError("Error cargando issues");
      } finally {
        setLoading(false);
      }
    };
    fetchIssues();
  }, [token, selectedProject]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (e.target.name === "project") {
      setSelectedProject(e.target.value);
      setFormData({ title: "", description: "", status: "Abierto", priority: "Media", assignedToId: "" });
      setEditing(null);
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedProject) return;

    try {
      setLoading(true);
      let savedIssue: Issue;

      if (editing) {
        savedIssue = await updateIssue(editing.id, { ...formData, projectId: selectedProject, tags: [] }, token);
        setIssues(issues.map(i => (i.id === savedIssue.id ? savedIssue : i)));
        setEditing(null);
      } else {
        savedIssue = await createIssue({ ...formData, projectId: selectedProject, tags: [] }, token);
        setIssues([...issues, savedIssue]);
      }

      // Clasificación después de guardar
      try {
        const res = await classifyIssue(savedIssue.title, savedIssue.description, token);
        const updatedIssue = await updateIssue(savedIssue.id, { ...savedIssue, tags: res.tags }, token);
        setIssues(issues => issues.map(i => (i.id === updatedIssue.id ? updatedIssue : i)));
      } catch (err) {
        console.error("Error clasificando issue:", err);
      }

      setFormData({ title: "", description: "", status: "Abierto", priority: "Media", assignedToId: "" });
    } catch (err) {
      console.error(err);
      setError("Error guardando issue");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (issue: Issue) => {
    setEditing(issue);
    setFormData({
      title: issue.title,
      description: issue.description,
      status: issue.status,
      priority: issue.priority,
      assignedToId: issue.assignedToId || "",
    });
    setSelectedProject(issue.projectId);
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    if (!confirm("¿Eliminar esta issue?")) return;
    try {
      await deleteIssue(id, token);
      setIssues(issues.filter(i => i.id !== id));
    } catch (err) {
      console.error(err);
      setError("Error eliminando issue");
    }
  };

  if (!projects.length) {
    return (
      <div className="p-6">
        <p className="text-gray-500">No hay proyectos disponibles. Por favor, crea un proyecto primero.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Issues</h1>

      {/* Select proyecto */}
      <div className="mb-4">
        <label className="block mb-1 font-medium text-gray-700">Selecciona proyecto:</label>
        <select
          name="project"
          value={selectedProject || ""}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl w-full max-w-xs focus:ring-2 focus:ring-blue-400 outline-none transition"
        >
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      {/* Formulario Crear/Editar */}
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow-md mb-6 flex flex-col gap-4">
        <input
          type="text"
          name="title"
          placeholder="Título"
          value={formData.title}
          onChange={handleChange}
          required
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
        />
        <textarea
          name="description"
          placeholder="Descripción"
          value={formData.description}
          onChange={handleChange}
          required
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
        >
          <option value="Abierto">Abierto</option>
          <option value="En progreso">En progreso</option>
          <option value="Cerrado">Cerrado</option>
        </select>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
        >
          <option value="Bajo">Bajo</option>
          <option value="Media">Media</option>
          <option value="Alta">Alta</option>
        </select>

        {/* AssignedTo */}
        <select
          name="assignedToId"
          value={formData.assignedToId}
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
        >
          <option value="">-- Seleccionar usuario --</option>
          {users
            .filter(u => u.role !== "Admin")
            .map(u => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
        </select>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition disabled:opacity-60"
          >
            {editing ? "Actualizar" : "Crear"}
          </button>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setFormData({ title: "", description: "", status: "Abierto", priority: "Media", assignedToId: "" });
              }}
              className="bg-gray-300 text-gray-800 px-5 py-2 rounded-xl hover:bg-gray-400 transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Kanban */}
      <div className="grid grid-cols-3 gap-4">
        {issues.length ? (
          issues.map(issue => (
            <div key={issue.id} className="bg-white p-4 rounded-xl shadow flex flex-col">
              <h3 className="font-semibold mb-2">{issue.title}</h3>
              <p className="text-gray-600 mb-2">{issue.description}</p>
              <p className="text-sm text-gray-500 mb-1">Status: {issue.status}</p>
              <p className="text-sm text-gray-500 mb-1">Priority: {issue.priority}</p>
              <p className="text-sm text-gray-500 mb-1">
                Asignado a: {issue.assignedToId ? users.find(u => u.id === issue.assignedToId)?.name : "Sin asignar"}
              </p>
              <div className="flex flex-wrap gap-1 mb-2">
                {(issue.tags || []).map(tag => (
                  <span key={tag} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{tag}</span>
                ))}
              </div>
              <div className="flex gap-2 mt-auto">
                <button onClick={() => handleEdit(issue)} className="text-blue-600 hover:underline">Editar</button>
                <button onClick={() => handleDelete(issue.id)} className="text-red-600 hover:underline">Eliminar</button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">No hay issues en este proyecto</p>
        )}
      </div>

      {error && <p className="text-red-500 mt-4">{error}</p>}
      {loading && <p className="text-gray-500 mt-2">Cargando...</p>}
    </div>
  );
}
