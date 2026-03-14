const express = require('express');
const router = express.Router();
const devicesController = require('../controllers/devices.controller');

router.get('/', devicesController.listarDispositivos);

router.post('/', devicesController.crearDispositivo);

router.get('/:id', devicesController.obtenerDispositivoPorId);

module.exports = router;