require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const librosRoutes = require("./routes/librosRoutes");
const prestamosRoutes = require("./routes/prestamosRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 Servidor funcionando");
});

// RUTAS
app.use("/auth", authRoutes);
app.use("/libros", librosRoutes);
app.use("/prestamos", prestamosRoutes); // 👈 ESTA ES LA CLAVE

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});