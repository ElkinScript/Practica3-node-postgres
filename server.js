// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Ruta de salud
app.get('/', (req, res) => {
  res.json({ message: 'Servidor Express + PostgreSQL funcionando' });
});

// Obtener todos los usuarios
app.get('/usuarios', async (req, res) => {
  try {
    const result = await db.query('SELECT id, nombre, correo FROM usuarios ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// Crear usuario
app.post('/usuarios', async (req, res) => {
  try {
    const { nombre, correo, contrasena } = req.body;
    if (!nombre || !correo || !contrasena) {
      return res.status(400).json({ error: 'Faltan datos' });
    }
    const insertQuery = `
      INSERT INTO usuarios (nombre, correo, contrasena)
      VALUES ($1, $2, $3)
      RETURNING id, nombre, correo
    `;
    const values = [nombre, correo, contrasena];
    const result = await db.query(insertQuery, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear usuario' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
