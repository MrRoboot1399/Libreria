const express = require("express");
const router = express.Router();

// IMPORTAR CONTROLADOR
const prestamosController = require("../controllers/prestamosController");

// RUTAS
router.get("/", prestamosController.getPrestamos);
router.post("/pedir", prestamosController.pedirPrestamo);

module.exports = router;