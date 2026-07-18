# 📚 Book Tracker

Aplicación web Full Stack para la gestión de libros personales desarrollada como prueba técnica utilizando **Laravel 13** para el backend y **React** para el frontend.

---

# Tecnologías utilizadas

## Backend

- Laravel 13
- PHP 8.3+
- SQLite
- Eloquent ORM
- API REST

## Frontend

- React
- Axios
- Bootstrap 5
- SweetAlert2

---

# Funcionalidades

## Backend

- CRUD completo de libros
- Validaciones mediante FormRequest
- Estadísticas
- Búsqueda por título y autor
- Filtro por estado
- Ordenamiento
- Paginación
- Exportación de libros en CSV

## Frontend

- Listado de libros
- Crear libro
- Editar libro
- Eliminar libro
- Confirmación mediante SweetAlert2
- Estadísticas
- Búsqueda
- Filtros
- Ordenamiento
- Paginación
- Exportación CSV

---

# Instalación

## Clonar repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

---

# Backend

Entrar al directorio

```bash
cd Backend
```

Instalar dependencias

```bash
composer install
```

Copiar archivo de entorno

```bash
cp .env.example .env
```

Generar la llave

```bash
php artisan key:generate
```

Ejecutar migraciones

```bash
php artisan migrate
```

Ejecutar seeders

```bash
php artisan db:seed
```

Iniciar servidor

```bash
php artisan serve
```

Servidor

```
http://127.0.0.1:8000
```

---

# Frontend

Entrar al directorio

```bash
cd Frontend
```

Instalar dependencias

```bash
npm install
```

Ejecutar

```bash
npm run dev
```

Servidor

```
http://localhost:5173
```

---

# Endpoints principales

## Libros

| Método | Endpoint | Descripción |
|---------|----------|-------------|
|GET|/api/books|Listar libros|
|POST|/api/books|Crear libro|
|GET|/api/books/{id}|Consultar libro|
|PUT|/api/books/{id}|Actualizar libro|
|DELETE|/api/books/{id}|Eliminar libro|

---

## Estadísticas

```
GET /api/stats
```

---

## Exportación

```
GET /api/books/export
```

Descarga la colección completa en formato CSV.

---

# Base de datos

Tabla principal:

**books**

Campos

- title
- author
- genre
- publication_year
- status
- rating
- notes

---

# Validaciones

- Título obligatorio
- Autor obligatorio
- Género obligatorio
- Año válido
- Estado obligatorio
- Rating entre 1 y 5
- Solo se puede calificar un libro con estado **Terminado**

---

# Arquitectura

Frontend

```
React
   │
Axios
   │
Laravel API
   │
SQLite
```

---

# Capturas

Agregar aquí imágenes de:

- Dashboard
- Crear libro
- Editar libro
- Estadísticas
- Exportación CSV

---

# Autor

Jhon Alexander Moreno Ríos