const pool = require("../config/database");

class Examination {
  static async getAll() {
    const query = `
      SELECT e.*, d.name as doctor_name 
      FROM examinations e 
      LEFT JOIN doctors d ON e.doctor_id = d.id 
      ORDER BY e.created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async getById(id) {
    const query = "SELECT * FROM examinations WHERE id = $1";
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async create(data) {
    const query = `
      INSERT INTO examinations (
        doctor_id, doctor_name, register_number, department, 
        hospital, patient_name, birth_date, age, gender,
        patient_phone, patient_address, examination_type,
        specimen_source, fluid_origin, fixation_type,
        tissue_location, specimen_date, clinical_notes,
        clinical_diagnosis, last_menstruation, previous_pa_number,
        previous_pa_date, doctor_signature
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23)
      RETURNING *
    `;

    const values = [
      data.doctor_id,
      data.doctor_name,
      data.register_number,
      data.department,
      data.hospital,
      data.patient_name,
      data.birth_date,
      data.age,
      data.gender,
      data.patient_phone,
      data.patient_address,
      data.examination_type,
      data.specimen_source,
      data.fluid_origin,
      data.fixation_type,
      data.tissue_location,
      data.specimen_date,
      data.clinical_notes,
      data.clinical_diagnosis,
      data.last_menstruation,
      data.previous_pa_number,
      data.previous_pa_date,
      data.doctor_signature,
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(data).forEach((key) => {
      fields.push(`${key} = $${paramCount}`);
      values.push(data[key]);
      paramCount++;
    });

    values.push(id);
    const query = `UPDATE examinations SET ${fields.join(
      ", "
    )} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async delete(id) {
    const query = "DELETE FROM examinations WHERE id = $1";
    await pool.query(query, [id]);
    return true;
  }

  static async search(keyword) {
    const query = `
      SELECT e.*, d.name as doctor_name 
      FROM examinations e 
      LEFT JOIN doctors d ON e.doctor_id = d.id 
      WHERE e.patient_name ILIKE $1 
      OR e.register_number ILIKE $1 
      OR e.hospital ILIKE $1 
      ORDER BY e.created_at DESC
    `;
    const result = await pool.query(query, [`%${keyword}%`]);
    return result.rows;
  }
}

module.exports = Examination;
