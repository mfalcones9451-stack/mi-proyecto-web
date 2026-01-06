// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Servirá los archivos del cliente

// Conexión a Base de Datos (MongoDB)
// NOTA: Si no hay variable de entorno, usará una local temporal para pruebas
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mi_app_db';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => console.error('Error conectando a MongoDB:', err));

// Esquema de datos (Modelo)
const TareaSchema = new mongoose.Schema({
    texto: String,
    hecho: Boolean
});
const Tarea = mongoose.model('Tarea', TareaSchema);

// Rutas API (Endpoints)

// 1. Obtener todas las tareas
app.get('/api/tareas', async (req, res) => {
    const tareas = await Tarea.find();
    res.json(tareas);
});

// 2. Crear una tarea
app.post('/api/tareas', async (req, res) => {
    const nuevaTarea = new Tarea({ texto: req.body.texto, hecho: false });
    await nuevaTarea.save();
    res.json(nuevaTarea);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});