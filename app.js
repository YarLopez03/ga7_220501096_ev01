// Importamos el módulo Express
const express = require("express");

// Creamos una instancia de la aplicación Express
const app = express();

// Importamos CORS para permitir peticiones desde otros orígenes
const cors = require("cors");

// Importamos las rutas de autenticación
const authRoutes = require("./routes/auth");

// Habilitamos CORS en toda la aplicación
app.use(cors());

// Middleware para permitir que Express interprete cuerpos en formato JSON
app.use(express.json()); // Para JSON

// Registramos las rutas de autenticación bajo el prefijo /api
app.use("/api", authRoutes);

// Puerto sugerido según tu preferencia (almacenado en memoria)
const PORT = 9090;

// Iniciamos el servidor y escuchamos en el puerto indicado
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
