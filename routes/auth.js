const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");


// ------------------ REGISTRO ------------------
router.post("/register", async (req, res) => {
    const { username, password } = req.body;

    // Validaciones básicas
    if (!username || !password) {
        return res.status(400).json({ message: "Usuario y contraseña son obligatorios" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(sql, [username, hashedPassword], (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({ message: "El usuario ya existe" });
            }
            return res.status(500).json({ message: "Error en el servidor" });
        }

        res.json({ message: "Usuario registrado correctamente" });
    });
});


// ------------------ LOGIN ------------------
router.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username = ?";

    db.query(sql, [username], async (err, result) => {
        if (err) return res.status(500).json({ message: "Error en el servidor" });

        if (result.length === 0) {
            return res.status(401).json({ message: "Error en la autenticación (usuario no existe)" });
        }

        const user = result[0];
        const validPass = await bcrypt.compare(password, user.password);

        if (!validPass) {
            return res.status(401).json({ message: "Error en la autenticación (contraseña incorrecta)" });
        }

        res.json({ message: "Autenticación satisfactoria" });
    });
});

module.exports = router;
