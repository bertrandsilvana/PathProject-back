const AlertaCPM = require('../models/alertaCPM.model');

exports.getAlertas = async (req, res) => {
  const alertas = await AlertaCPM.getAll();
  res.json(alertas);
};

exports.getByProyecto = async (req, res) => {
  const alertas = await AlertaCPM.getByProyecto(req.params.id);
  res.json(alertas);
};

exports.createAlerta = async (req, res) => {
  const alerta = await AlertaCPM.create(req.body);
  res.status(201).json(alerta);
};

exports.deleteAlerta = async (req, res) => {
  await AlertaCPM.delete(req.params.id);
  res.json({ message: 'Alerta eliminada' });
};

