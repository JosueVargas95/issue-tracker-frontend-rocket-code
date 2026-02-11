
---

### **ARCHITECTURE.md**
```markdown
# Arquitectura Frontend

## Stack

- **React 18** → Librería UI declarativa
- **Vite** → Bundler moderno, rápido y con soporte TS nativo
- **TypeScript** → Tipado fuerte para seguridad y mantenimiento
- **Tailwind CSS 4** → Estilos utilitarios rápidos y consistentes

## Decisiones técnicas

1. **Vite sobre CRA**  
   - Inicio de proyecto más rápido  
   - Bundling moderno y hot reload instantáneo  
   - Compatible con frameworks futuros

2. **Estructura de carpetas**  
   - Separación por responsabilidades:
     - `pages/` → páginas visibles
     - `layouts/` → componentes de layout reutilizables
     - `components/` → UI genérica
     - `services/` → lógica de API y manejo de tokens
     - `context/` → manejo de estado global (AuthContext)
   - Esta estructura no es oficial, pero sigue buenas prácticas de React + DDD de frontend.

3. **Rutas**  
   - `main.tsx` monta React + AuthContext + Router
   - `App.tsx` contiene layout global (DashboardLayout)
   - `Outlet` en App pasa la vista de página correspondiente al layout
   - `ProtectedRoute` controla acceso según JWT

4. **Estado global**  
   - `AuthContext` guarda token y usuario
   - Context usado para login/logout y autorización de peticiones
   - Alternativas posibles: Redux, Zustand (para proyectos más grandes)

5. **HTTP Service**  
   - Servicio centralizado (`httpService.ts`) para peticiones
   - Incluye token automáticamente en headers
   - Facilidad de agregar interceptores o manejo de errores global

6. **Manejo de datos**  
   - Issues y proyectos cargados mediante fetch + estado local
   - Kanban dinámico según proyecto seleccionado
   - Clasificación de issues realizada al momento de crear/actualizar
   - Campos validados con `zod` para seguridad

7. **Tailwind CSS**  
   - Clases utilitarias para consistencia
   - Responsive y con focus/hover states
   - Se asegura coherencia visual entre inputs, selects y botones
