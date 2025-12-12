// Importamos el módulo Express
const express = require("express");

// Creamos un enrutador de Express
const router = express.Router();

// Importamos la conexión a la base de datos
const db = require("../db");

// Importamos bcrypt para encriptar contraseñas
const bcrypt = require("bcryptjs");


// ------------------ REGISTRO ------------------
router.post("/register", async (req, res) => {
    // Extraemos username y password enviados en el cuerpo de la petición
    const { username, password } = req.body;

    // Validación básica para asegurar que ambos campos existen
    if (!username || !password) {
        return res.status(400).json({ message: "Usuario y contraseña son obligatorios" });
    }

    // Encriptamos la contraseña con un salt de 10 rondas
    const hashedPassword = await bcrypt.hash(password, 10);

    // Consulta SQL para insertar un nuevo usuario
    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    // Ejecutamos la consulta
    db.query(sql, [username, hashedPassword], (err, result) => {
        // Si hay un error verificamos si es por usuario duplicado
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({ message: "El usuario ya existe" });
            }
            // Cualquier otro error es interno del servidor
            return res.status(500).json({ message: "Error en el servidor" });
        }

        // Si todo salió bien enviamos una respuesta exitosa
        res.json({ message: "Usuario registrado correctamente" });
    });
});


// ------------------ LOGIN ------------------
router.post("/login", (req, res) => {
    // Obtenemos los datos enviados desde el cliente
    const { username, password } = req.body;

    // Consulta SQL para obtener el usuario según el username
    const sql = "SELECT * FROM users WHERE username = ?";

    // Ejecutamos la consulta
    db.query(sql, [username], async (err, result) => {
        // Manejo de errores del servidor
        if (err) return res.status(500).json({ message: "Error en el servidor" });

        // Si no se encuentra el usuario retornamos error de autenticación
        if (result.length === 0) {
            return res.status(401).json({ message: "Error en la autenticación (usuario no existe)" });
        }

        // Obtenemos el primer registro devuelto
        const user = result[0];

        // Comparamos la contraseña enviada con la almacenada en la BD
        const validPass = await bcrypt.compare(password, user.password);

        // Si la contraseña no coincide, enviamos error
        if (!validPass) {
            return res.status(401).json({ message: "Error en la autenticación (contraseña incorrecta)" });
        }

        // Si todo es correcto, autenticación exitosa
        res.json({ message: "Autenticación satisfactoria" });
    });
});

// Exportamos el enrutador para usarlo en otras partes del proyecto
module.exports = router;

