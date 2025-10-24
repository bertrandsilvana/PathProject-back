const ResultadoCPM = require('../models/resultadoCPM.model');


exports.getResultados = async (req, res) => {
  const resultados = await ResultadoCPM.getAll();
  res.json(resultados);
};

exports.getByProyecto = async (req, res) => {
  const resultados = await ResultadoCPM.getByProyecto(req.params.id);
  res.json(resultados);
};

exports.createResultado = async (req, res) => {
  const resultado = await ResultadoCPM.create(req.body);
  res.status(201).json(resultado);
};

exports.deleteResultado = async (req, res) => {
  await ResultadoCPM.delete(req.params.id);
  res.json({ message: 'Resultado CPM eliminado' });
};

