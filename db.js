// Importamos el módulo mysql2 para conectarnos a MySQL
const mysql = require("mysql2");

// Creamos una conexión a la base de datos con los datos proporcionados
const db = mysql.createConnection({
    host: "localhost",   // Dirección del servidor MySQL
    user: "root",        // Usuario de MySQL
    password: "root",    // Contraseña del usuario
    database: "ga7_220501096_ev01" // Nombre de la base de datos
});

// Intentamos establecer la conexión
db.connect((err) => {
    // Si ocurre un error al conectar, detenemos la ejecución y mostramos el error
    if (err) throw err;

    // Si todo sale bien, mostramos mensaje de éxito
    console.log("Conexión a MySQL exitosa");
});

// Exportamos la conexión para poder usarla en otros módulos del proyecto
module.exports = db;
