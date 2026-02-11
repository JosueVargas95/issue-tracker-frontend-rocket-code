# Plan de despliegue en GCP

## Objetivo
Desplegar la aplicación frontend en Google Cloud Platform de forma segura y escalable.

## Servicio a usar

- **Google Cloud Storage + Cloud CDN**
  - Subir build estático (`dist/`) a bucket de GCS
  - Configurar bucket como website estático
  - Cloud CDN para caching y performance
  - Opción de custom domain y HTTPS automático

- **Alternativa**: Google App Engine
  - Deploy con `npm run build` + `gcloud app deploy`
  - Maneja escalabilidad automática
  - Permite redirección y routing de SPA (rewrite a `index.html`)

## Variables de entorno

- Se utilizan variables de entorno en Vite (`VITE_API_URL`) para apuntar a backend
- En producción, se pueden reemplazar con `.env.production` o mediante Cloud Build substitutions

## Consideraciones

1. **SPA Routing**  
   - Todas las rutas del frontend deben mapearse a `index.html` (rewrites) para React Router

2. **Seguridad**  
   - JWT guardado en `localStorage`  
   - HTTPS obligatorio en producción  
   - CORS configurado correctamente en backend para origen del frontend

3. **Pruebas**  
   - Deploy temporal en un bucket de desarrollo  
   - Test de login, fetch de proyectos e issues  
   - Test de rutas protegidas y expiración de token

4. **Preguntas frecuentes**
   - **Q**: ¿Cómo manejar tokens expirados?  
     **A**: Detectar 401 en fetch y redirigir al login
   - **Q**: ¿Puedo usar otro dominio?  
     **A**: Sí, configurar CORS en backend y custom domain en GCS/Cloud CDN
