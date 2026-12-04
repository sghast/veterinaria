# Sistema de veterinaria

## Requisitos

- Node.js y npm
- MongoDB disponible y configurado para el backend

## Instalación

Desde la carpeta raíz del proyecto:

```powershell
npm run setup
```

## Ejecución

Inicia cada servicio en una terminal distinta, desde la raíz:

```powershell
npm run dev:backend
```

```powershell
npm run dev
```

El frontend estará disponible en `http://localhost:5173`. El backend usa el puerto
definido por `PORT` (3000 si no se configura). El backend necesita que su archivo
`sistema-veterinaria/backend/.env` tenga una URI válida y accesible en `MONGO_URI`.
El frontend obtiene la URL de la API de `sistema-veterinaria/frontend/.env`, en
`VITE_API_URL`.

Para verificar la compilación del frontend:

```powershell
npm run build
```
