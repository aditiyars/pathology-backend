const pool = require("../config/database");

class Doctor {
  static async getAll() {
    const query = "SELECT * FROM doctors ORDER BY id";
    const result = await pool.query(query);
    return result.rows;
  }

  static async create(name) {
    const query = "INSERT INTO doctors (name) VALUES ($1) RETURNING *";
    const result = await pool.query(query, [name]);
    return result.rows[0];
  }

  static async update(id, name) {
    const query = "UPDATE doctors SET name = $1 WHERE id = $2 RETURNING *";
    const result = await pool.query(query, [name, id]);
    return result.rows[0];
  }

  static async delete(id) {
    const query = "DELETE FROM doctors WHERE id = $1";
    await pool.query(query, [id]);
    return true;
  }
}

module.exports = Doctor;
