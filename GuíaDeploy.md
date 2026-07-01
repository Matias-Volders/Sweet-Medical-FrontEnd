# Sweet Medical - Plataforma de Seguro de la Salud - Frontend

**Desarrollo de Software - 1C 2026 - Grupo 12**

Guía de despliegue del proyecto Sweet Medical: aplicación para gestión de turnos médicos, compuesta por un backend en Node.js/Express y un frontend en React + Vite, con base de datos MongoDB.

## Stack

- **Base de datos:** MongoDB Atlas (plan Free)
- **Backend:** Node.js / Express (Docker)
- **Frontend:** React + Vite (Docker)
- **Hosting:** Render (Web Services)

---

## Frontend - Docker
El frontend incluye un `Dockerfile` multietapa y un `.dockerignore` en la carpeta `client/` para construir y servir la aplicación.
Este archivo define dos etapas:
- **Build:** instala las dependencias, inyecta la variable `REACT_APP_API_URL` y compila el bundle de producción con `react-scripts`.
- **Runtime:** toma el bundle compilado y lo sirve como contenido estático usando `serve`.
> **Nota:** `REACT_APP_API_URL` se inyecta en tiempo de build. Si cambia la URL del backend, es necesario relanzar el deploy del frontend para que tome el nuevo valor.

---

## Frontend - Render

1. Crear un nuevo **Web Service** en Render siguiendo el mismo proceso que para el backend, apuntando al repositorio del frontend del grupo 12.
2. Configurar el servicio con **Language: Docker**.
3. Agregar las variables de entorno:


   | Variable | Descripción |
   |---|---|
   | `HOST` | `0.0.0.0` |
   | `REACT_APP_API_URL` | URL del backend desplegado | 


4. Configurar el **Health Check Path** en `/health`.
5. Deshabilitar **Auto-Deploy**.

---

## Deploy de nuevas versiones


- Render está configurado para desplegar desde una rama específica del repositorio (por ejemplo `release1.1.0` o una rama de entrega puntual).
- Para cambiar la rama: en la sección **Build**, hacer clic en **Edit** junto a **Branch** y seleccionar la nueva rama por ejemplo `release1.2.0`.
- Para subir una nueva versión:
  1. Hacer `git push` con el nuevo commit a la rama configurada.
  2. Lanzar manualmente el deploy desde Render:
     - **Deploy latest commit** → si no cambió la rama.
     - **Clear build cache & deploy** → si se cambió la rama, para forzar un build limpio.

---

## Resumen del flujo

```
MongoDB Atlas (DB)
      ↓ connection string
Backend (Render / Docker) ←→ IP whitelist en Atlas
      ↓ REACT_APP_API_URL
Frontend (Render / Docker)
```





