# My Blog API

API REST para un blog, construida con **NestJS 12**, **TypeORM** y **PostgreSQL**. Gestiona usuarios (con perfil), posts y categorías, con autenticación JWT y documentación interactiva con Swagger.

## Stack

- **NestJS 12** (ES modules, TypeScript 6)
- **PostgreSQL 15** + **TypeORM** (migraciones, sin `synchronize`)
- **Passport** (estrategias `local` y `jwt`) + **bcrypt** para el hash de contraseñas
- **class-validator / class-transformer** para validar y serializar
- **Swagger** (`@nestjs/swagger`) para la documentación
- **Helmet** y CORS habilitados
- **Vitest** para los tests, **oxlint** y **Prettier** para lint y formato
- **@nestjs/observe** (opcional) para trazas y métricas

## Requisitos

- Node.js >= 20
- Docker y Docker Compose (para la base de datos)

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Crear el archivo de entorno y completar los valores
cp .env-example .env

# 3. Levantar PostgreSQL (y pgAdmin, opcional)
docker compose up -d

# 4. Ejecutar las migraciones
npm run migrations:run

# 5. Arrancar en modo desarrollo
npm run start:dev
```

La API queda en `http://localhost:8080` y la documentación Swagger en **`http://localhost:8080/docs`**.
pgAdmin queda disponible en `http://localhost:5050`.

## Variables de entorno

Todas están documentadas en [.env-example](.env-example). Docker Compose lee las mismas variables desde `.env`.

| Variable | Descripción |
| --- | --- |
| `POSTGRES_HOST` / `POSTGRES_PORT` | Host y puerto de PostgreSQL (`localhost` / `5432`) |
| `POSTGRES_DB` / `POSTGRES_USER` / `POSTGRES_PASSWORD` | Base de datos y credenciales |
| `JWT_SECRET` | Clave para firmar los JWT (obligatoria; usa una cadena larga y aleatoria) |
| `PGADMIN_DEFAULT_EMAIL` / `PGADMIN_DEFAULT_PASSWORD` | Acceso a pgAdmin |
| `OBSERVE_APP_KEY` / `OBSERVE_APP_SECRET` | Opcional, para NestJS Observe |
| `PORT` | Opcional, puerto de la API (por defecto `8080`) |

> El archivo `.env` está en `.gitignore`: nunca subas credenciales reales al repositorio.

## Autenticación

1. Registra un usuario con `POST /users`.
2. Inicia sesión con `POST /auth/login` enviando `email` y `password`. La respuesta incluye el usuario y un `access_token` (válido 6 días).
3. Envía el token en las rutas protegidas: `Authorization: Bearer <token>`.

En Swagger, usa el botón **Authorize** para pegar el token.

## Endpoints

🔒 = requiere JWT

### Auth
| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/auth/login` | Login con email y contraseña; devuelve el JWT |

### Users
| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/users` | Listar usuarios con su perfil |
| GET | `/users/:id` | Obtener un usuario |
| GET | `/users/:id/profile` | Obtener el perfil de un usuario |
| GET | `/users/:id/posts` | Listar los posts de un usuario |
| POST | `/users` | Registrar un usuario con su perfil |
| PUT | `/users/:id` | Actualizar usuario y/o perfil |
| DELETE | `/users/:id` | Eliminar un usuario |

### Posts
| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/posts` | Listar posts (con autor y categorías) |
| GET | `/posts/:id` | Obtener un post |
| POST | `/posts` 🔒 | Crear un post; el autor es el usuario del token |
| PUT | `/posts/:id` 🔒 | Actualizar un post |
| DELETE | `/posts/:id` 🔒 | Eliminar un post |

### Categories
| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/categories` | Listar categorías |
| GET | `/categories/:id` | Obtener una categoría |
| GET | `/categories/:id/posts` | Listar los posts de una categoría |
| POST | `/categories` | Crear una categoría |
| PUT | `/categories/:id` | Actualizar una categoría |
| DELETE | `/categories/:id` | Eliminar una categoría |

### Ejemplos

Registrar un usuario:

```json
POST /users
{
  "email": "daniel@example.com",
  "password": "SuperSecreta123",
  "profile": { "name": "Daniel", "lastName": "Holguín", "avatar": "https://i.pravatar.cc/300" }
}
```

Crear un post (con token):

```json
POST /posts
{
  "title": "Primeros pasos con NestJS",
  "content": "NestJS es un framework de Node.js...",
  "summary": "Una introducción práctica a NestJS",
  "isDraft": false,
  "categoryIds": [1, 2]
}
```

## Modelo de datos

- **User** (`users`): email único y contraseña hasheada con bcrypt (nunca se devuelve en las respuestas). Tiene un **Profile** (1:1) y muchos **Posts** (1:N).
- **Profile** (`profile`): nombre, apellido y avatar.
- **Post** (`posts`): título, contenido, resumen, imagen de portada e `isDraft`. Pertenece a un usuario y tiene varias categorías (N:M en la tabla `posts_categories`).
- **Category** (`categories`): nombre único, descripción e imagen de portada.

## Estructura del proyecto

```
src/
├── auth/        # Login, estrategias Passport (local y JWT)
├── users/       # Usuarios y perfiles
├── posts/       # Posts y categorías
├── ai/          # Módulo de IA (en construcción)
├── common/      # DTOs compartidos
├── database/    # ormconfig.ts (CLI de TypeORM) y migraciones
├── env.model.ts # Tipado de las variables de entorno
├── app.module.ts
└── main.ts      # Bootstrap: ValidationPipe, Swagger, Helmet, CORS
```

## Scripts

| Script | Descripción |
| --- | --- |
| `npm run start:dev` | Desarrollo con recarga automática |
| `npm run start:debug` | Desarrollo con depurador |
| `npm run build` | Compilar a `dist/` |
| `npm run start:prod` | Ejecutar la versión compilada |
| `npm run lint` | Lint con oxlint |
| `npm run format` | Formatear con Prettier |
| `npm test` | Tests unitarios (Vitest) |
| `npm run test:e2e` | Tests end-to-end |
| `npm run test:cov` | Cobertura de tests |

### Migraciones

```bash
npm run migrations:run                                         # Aplicar migraciones pendientes
npm run migrations:show                                        # Ver el estado de las migraciones
npm run migrations:generate ./src/database/migrations/nombre   # Generar a partir de cambios en las entidades
npm run migrations:create ./src/database/migrations/nombre     # Crear una migración vacía
```

## Pendientes conocidos

- Las rutas de `users` y `categories` no requieren autenticación.
- `PUT` y `DELETE /posts/:id` exigen un token, pero no verifican que el usuario sea el autor del post.
- El módulo `ai` todavía no tiene funcionalidad.
- CORS acepta cualquier origen (`origin: '*'`).

## Licencia

UNLICENSED (proyecto privado).
