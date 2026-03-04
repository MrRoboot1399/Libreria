const express = require("express");
const router = express.Router();

// 👇 IMPORTAMOS TODO el controlador (no destructurado)
const authController = require("../controllers/authController");

// Rutas
router.post("/register", authController.registrar);
router.post("/login", authController.login);

module.exports = router;