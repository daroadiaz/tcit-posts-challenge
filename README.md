# Challenge TCIT: Posts

Aplicación para crear, listar, filtrar y eliminar posts. El frontend está hecho en React con Redux y consume una API JSON en Node.js que guarda los datos en PostgreSQL.

## Stack

- **Frontend:** React 19, Redux Toolkit, Vite
- **Backend:** Node.js, Express 5, `pg`
- **Base de datos:** PostgreSQL 16 (con Docker Compose)
- **Tests:** Vitest y Supertest

## Requisitos

- Node.js 20 o superior
- Docker (o un PostgreSQL instalado localmente)

## Cómo ejecutarlo

### 1. Base de datos

```bash
docker compose up -d
```

Levanta PostgreSQL en el puerto 5432 y crea la tabla `posts` la primera vez.

Si prefieres usar un PostgreSQL ya instalado, crea una base de datos, ajusta las variables de `backend/.env` y ejecuta `npm run db:migrate` dentro de `backend`.

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

La API queda disponible en `http://localhost:3000/api`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación queda en `http://localhost:5173`. Si la API corre en otra dirección, se puede indicar con la variable `VITE_API_URL` (ver `frontend/.env.example`).

## API

| Método | Ruta             | Descripción                        | Respuesta                 |
| ------ | ---------------- | ---------------------------------- | ------------------------- |
| GET    | `/api/posts`     | Lista todos los posts              | `200` con el arreglo      |
| POST   | `/api/posts`     | Crea un post                       | `201` con el post creado  |
| DELETE | `/api/posts/:id` | Elimina un post                    | `200` con el post eliminado |

Ejemplo de post:

```json
{
  "id": 1,
  "name": "Post 1",
  "description": "Hola, ¿cómo están?",
  "createdAt": "2025-01-01T12:00:00.000Z"
}
```

Errores: `400` si los datos no son válidos (nombre y descripción son obligatorios, con un máximo de 100 y 500 caracteres) y `404` si el post a eliminar no existe. Todas las respuestas de error tienen la forma `{ "message": "..." }`.

## Decisiones de implementación

- **Una sola carga de la lista.** `GET /api/posts` se llama una vez al montar la vista. Al crear o eliminar, el store se actualiza con el post que devuelve la API, sin volver a pedir la lista. El thunk `fetchPosts` además tiene una condición que evita la llamada duplicada que provoca `StrictMode` en desarrollo.
- **Filtro local.** El texto del filtro vive en Redux y la lista filtrada se calcula con un selector memoizado, sin llamadas a la API. La búsqueda no distingue mayúsculas ni tildes.
- **Nomenclatura.** Las columnas de la base de datos van en snake_case y la API las expone en camelCase (`created_at` pasa a `createdAt`).
- **Consultas parametrizadas.** Todas las consultas usan parámetros (`$1`, `$2`) y `RETURNING` para devolver el registro creado o eliminado en una sola consulta.
- **Validación en el backend.** La API valida los datos aunque el formulario también lo haga, y responde con mensajes que el frontend muestra tal cual.

## Tests

```bash
cd backend && npm test
cd frontend && npm test
```

Los tests del backend cubren los endpoints y la validación (con el acceso a datos simulado, por lo que no necesitan una base de datos). Los del frontend cubren el reducer y el selector del filtro. Ambos se ejecutan también en GitHub Actions en cada push.

## Estructura

```
backend/
  db/schema.sql        Esquema de la base de datos
  src/
    routes/            Rutas de la API
    controllers/       Lógica de cada endpoint
    models/            Consultas a PostgreSQL
    middlewares/       Validación y manejo de errores
frontend/
  src/
    app/store.js       Configuración del store
    features/posts/    Slice, selectores y cliente de la API
    components/        Filtro, lista y formulario
```
