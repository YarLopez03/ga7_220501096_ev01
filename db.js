const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "ga7_220501096_ev01"
});

db.connect((err) => {
    if (err) throw err;
    console.log("Conexión a MySQL exitosa");
});

module.exports = db;
