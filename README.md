# Aplicación Cliente-Servidor con Go, PostgreSQL y Docker

Este proyecto es una aplicación sencilla de tareas.

## Tecnologías

- Frontend: HTML, CSS y JavaScript
- Backend: Go
- Base de datos: PostgreSQL
- Contenedores: Docker y Docker Compose

## Estructura

```txt
proyecto-go-postgres-docker/
├── backend/
│   ├── main.go
│   ├── go.mod
│   ├── handlers/
│   ├── models/
│   └── Dockerfile
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Dockerfile
└── docker-compose.yml
```

## Cómo ejecutar

Abre una terminal dentro de la carpeta del proyecto y ejecuta:

```bash
docker compose up --build
```

Luego abre en el navegador:

```txt
http://localhost:3000
```

Backend:

```txt
http://localhost:8080/api/tasks
```

PostgreSQL:

```txt
localhost:5432
Base de datos: tareasdb
Usuario: postgres
Contraseña: postgres
```

## Detener el proyecto

```bash
docker compose down
```

## Eliminar también los datos guardados

```bash
docker compose down -v
```
