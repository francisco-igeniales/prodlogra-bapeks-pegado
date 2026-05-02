import pool from '../lib/db.js';

export default async function handler(req, res) {
  try {
    const [rows] = await pool.query('SELECT NOW() AS fecha');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
