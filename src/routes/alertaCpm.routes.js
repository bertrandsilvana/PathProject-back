const express = require('express');
const router = express.Router();
const alertaCPMController = require('../controllers/alertaCpm.controller');

router.get('/', alertaCPMController.getAlertas);
router.get('/proyecto/:id', alertaCPMController.getByProyecto);
router.post('/', alertaCPMController.createAlerta);
router.delete('/:id', alertaCPMController.deleteAlerta);

module.exports = router;

