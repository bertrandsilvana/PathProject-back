const express = require('express');
const router = express.Router();
const resultadoCPMController = require('../controllers/resultadoCpm.controller');

router.get('/', resultadoCPMController.getResultados);
router.get('/proyecto/:id', resultadoCPMController.getByProyecto);
router.post('/', resultadoCPMController.createResultado);
router.delete('/:id', resultadoCPMController.deleteResultado);

module.exports = router;

