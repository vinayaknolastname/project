const express = require('express');
const pool = require('../db');
const { mapAddress } = require('../utils/mappers');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId || 'user_buyer';
    const [rows] = await pool.query('SELECT * FROM addresses WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    res.json(rows.map(mapAddress));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const userId = req.body.userId || 'user_buyer';
    const { name, email, street, city, state, zip, country, phone } = req.body;
    if (!name || !email || !street || !city || !state || !zip || !country || !phone) {
      return res.status(400).json({ error: 'All address fields are required' });
    }

    const id = `addr_${Date.now()}`;
    await pool.query(
      `INSERT INTO addresses (id, user_id, name, email, street, city, state, zip, country, phone)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, userId, name, email, street, city, state, zip, country, phone]
    );

    const [rows] = await pool.query('SELECT * FROM addresses WHERE id = ?', [id]);
    res.status(201).json(mapAddress(rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
