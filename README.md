# 🚀 Práctica 3 – Node.js + Express + PostgreSQL

Este proyecto implementa una API REST básica utilizando **Node.js**, **Express** y **PostgreSQL**.  
Permite registrar y listar usuarios desde una base de datos local, siguiendo las guías de la práctica de desarrollo web.

---

## 📂 Estructura del proyecto

practica3-node-postgres/
│
├── db.js # Configuración de conexión a PostgreSQL
├── server.js # Servidor principal con rutas
├── .env # Variables de entorno (NO subir)
├── .env.example # Ejemplo de variables de entorno
├── package.json
├── README.md
└── db/
└── init.sql # Script opcional para crear tabla usuarios


---

## ⚙️ Requisitos previos

- Node.js 18+  
- PostgreSQL (con **pgAdmin** instalado)
- Postman (para probar endpoints)

---

## 🧰 Instalación

1. Clona el repositorio:

   ```bash
   git clone https://github.com/tu_usuario/practica3-node-postgres.git
   cd practica3-node-postgres


Instala las dependencias:

npm install


Copia el archivo de entorno de ejemplo:

cp .env.example .env


Edita .env con tus credenciales locales:

PORT=
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=

🧱 Crear la base de datos

Abre pgAdmin o psql.

Crea la base de datos:

CREATE DATABASE usuarios_db;


Crea la tabla usuarios:

CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(50),
  correo VARCHAR(100),
  contrasena VARCHAR(100)
);

▶️ Ejecución

Para iniciar el servidor:

npm run dev


Servidor corriendo en:

http://localhost:3000

🔗 Endpoints disponibles
🩵 GET /

Verifica que el servidor esté activo.

{ "message": "Servidor Express + PostgreSQL funcionando" }

🧑‍💻 GET /usuarios

Obtiene todos los usuarios registrados.

[
  { "id": 1, "nombre": "Carlos", "correo": "carlos@example.com" }
]

➕ POST /usuarios

Crea un nuevo usuario.

Body (JSON):
{
  "nombre": "Maria Perez",
  "correo": "maria@example.com",
  "contrasena": "123456"
}

Respuesta:
{
  "id": 2,
  "nombre": "Maria Perez",
  "correo": "maria@example.com"
}

🧪 Pruebas con Postman

GET → http://localhost:3000/usuarios

POST → http://localhost:3000/usuarios
(Body → JSON)