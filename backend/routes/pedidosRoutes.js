const express = require('express');
const router = express.Router();

// Importamos la función exacta de tu pedidosController.js
const { crearPedido } = require('../controllers/pedidosController');

router.post('/', crearPedido); 

module.exports = router;