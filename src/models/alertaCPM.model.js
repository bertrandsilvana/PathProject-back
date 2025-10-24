const db = require('../db/connect/db');

const AlertaCPM = {
  async getAll() {
    const [rows] = await db.query('SELECT * FROM AlertaCPM');
    return rows;
  },

  async getByProyecto(id_proyecto) {
    const [rows] = await db.query('SELECT * FROM AlertaCPM WHERE id_proyecto = ?', [id_proyecto]);
    return rows;
  },

  async create(data) {
    const { id_proyecto, fecha, descripcion_cambio, camino_critico_antes, camino_critico_despues } = data;
    const [result] = await db.query(
      'INSERT INTO AlertaCPM (id_proyecto, fecha, descripcion_cambio, camino_critico_antes, camino_critico_despues) VALUES (?, ?, ?, ?, ?)',
      [id_proyecto, fecha, descripcion_cambio, camino_critico_antes, camino_critico_despues]
    );
    return { id_alerta: result.insertId, ...data };
  },

  async delete(id_alerta) {
    await db.query('DELETE FROM AlertaCPM WHERE id_alerta = ?', [id_alerta]);
  }
};

module.exports = AlertaCPM;

