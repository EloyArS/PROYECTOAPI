const express = require('express');
const router = express.Router();
const devicesController = require('../controllers/devices.controller');
//Listar dispositivo
router.get('/', devicesController.listarDispositivos);
//Crear dispositivo
router.post('/', devicesController.crearDispositivo);
//Obtener dispositivo por ID -NO IMPLEMENTADO EN FRONTED
router.get('/:id', devicesController.obtenerDispositivoPorId);
//Eliminar dispositivo
router.delete('/:id', devicesController.eliminarDispositivo);

module.exports = router;