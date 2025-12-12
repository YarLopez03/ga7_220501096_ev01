const express = require("express");
const app = express();
const cors = require("cors");
const authRoutes = require("./routes/auth");

app.use(cors());
app.use(express.json()); // Para JSON

app.use("/api", authRoutes);

// Puerto sugerido según tu preferencia
const PORT = 9090;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
