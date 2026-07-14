const express = require('express');
const pool = require('../db');
const { mapCoupon } = require('../utils/mappers');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM coupons ORDER BY created_at DESC');
    res.json(rows.map(mapCoupon));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:code', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM coupons WHERE code = ?', [req.params.code.toUpperCase()]);
    if (!rows[0]) return res.status(404).json({ error: 'Coupon not found' });
    if (new Date(rows[0].expires_at) < new Date()) {
      return res.status(400).json({ error: 'Coupon expired' });
    }
    res.json(mapCoupon(rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { code, description, discount, forNewUser, forMember, isPublic, expiresAt } = req.body;
    if (!code || !description || !discount || !expiresAt) {
      return res.status(400).json({ error: 'Missing required coupon fields' });
    }

    await pool.query(
      `INSERT INTO coupons (code, description, discount, for_new_user, for_member, is_public, expires_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        code.toUpperCase(),
        description,
        Number(discount),
        forNewUser ? 1 : 0,
        forMember ? 1 : 0,
        isPublic ? 1 : 0,
        new Date(expiresAt),
      ]
    );

    const [rows] = await pool.query('SELECT * FROM coupons WHERE code = ?', [code.toUpperCase()]);
    res.status(201).json(mapCoupon(rows[0]));
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Coupon code already exists' });
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:code', async (req, res) => {
  try {
    await pool.query('DELETE FROM coupons WHERE code = ?', [req.params.code.toUpperCase()]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
