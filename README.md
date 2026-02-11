# Issue Tracker Frontend

Aplicación frontend para gestión de proyectos e incidencias (issues) desarrollada con React + Vite + TypeScript + Tailwind CSS.

## Requisitos

- Node.js v22+
- npm o yarn
- Backend corriendo en http://localhost:8000 (ajustar `.env` si aplica)

## Instalación

1. Clonar el repositorio:

```bash
git clone <repo-url>
cd issue-tracker-frontend
```

2. Instalar dependencias:
```bash
<npm/yarn/pnpm/bun> install
```

3. Crear archivo .env en la raíz con la URL del backend:
```bash
VITE_API_URL=http://localhost:3000/api/v1
```

4. Ejecutar en modo desarrollo:
```bash
<npm/yarn/pnpm/bun> run dev
```

5. Abrir en el navegador:
```bash
http://localhost:5173
```

# Estructura de carpetas
```bash
src/
├─ assets/             # Imágenes, íconos
├─ components/         # Componentes reutilizables
├─ context/            # Contextos (Auth)
├─ layouts/            # Layouts (Dashboard, Auth)
├─ pages/              # Páginas principales (Login, Projects, Issues)
├─ services/           # Llamadas a API (HTTP, Auth, Projects, Issues)
├─ router/             # Rutas y navegación
├─ utils/              # Helpers y utilidades (JWT decode, etc.)
├─ index.css           # Estilos globales
├─ main.tsx            # Punto de entrada, monta React + Context
└─ App.tsx             # Layout global con Outlet

```