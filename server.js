require('dotenv').config();
const express = require('express');
const app = express();

// Middlewares
app.use(express.json());

// Conexión a la base de datos
const db = require('./src/config/db');

db.getConnection()
  .then(() => console.log('Conectado a la base de datos MySQL'))
  .catch(err => console.error('Error al conectar a la base de datos:', err));

// Rutas
const usuarioRoutes = require('./src/routes/usuario.routes');
const proyectoRoutes = require('./src/routes/proyecto.routes');
const tareaRoutes = require('./src/routes/tarea.routes');
const dependenciaRoutes = require('./src/routes/dependencia.routes');
const resultadoCpmRoutes = require('./src/routes/resultadoCPM.routes');
const alertaCpmRoutes = require('./src/routes/alertaCpm.routes');

app.use('/usuarios', usuarioRoutes);
app.use('/proyectos', proyectoRoutes);
app.use('/tareas', tareaRoutes);
app.use('/dependencias', dependenciaRoutes);
app.use('/resultados', resultadoCpmRoutes);
app.use('/alertas', alertaCpmRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});


