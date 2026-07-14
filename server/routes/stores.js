const express = require('express');
const pool = require('../db');
const { mapStore, mapUser } = require('../utils/mappers');

const router = express.Router();

async function getStores({ status, username } = {}) {
  let sql = `SELECT s.*, u.id AS uid, u.name AS uname, u.email AS uemail, u.image AS uimage
             FROM stores s JOIN users u ON u.id = s.user_id WHERE 1=1`;
  const params = [];

  if (status) {
    sql += ' AND s.status = ?';
    params.push(status);
  }
  if (username) {
    sql += ' AND s.username = ?';
    params.push(username);
  }

  sql += ' ORDER BY s.created_at DESC';
  const [rows] = await pool.query(sql, params);
  return rows.map((row) =>
    mapStore(row, mapUser({ id: row.uid, name: row.uname, email: row.uemail, image: row.uimage }))
  );
}

router.get('/', async (req, res) => {
  try {
    const stores = await getStores({ status: req.query.status, username: req.query.username });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const stores = await getStores();
    const store = stores.find((s) => s.id === req.params.id || s.username === req.params.id);
    if (!store) return res.status(404).json({ error: 'Store not found' });
    res.json(store);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, username, description, email, contact, address, userId } = req.body;
    if (!name || !username || !email) {
      return res.status(400).json({ error: 'name, username and email are required' });
    }

    const ownerId = userId || 'user_buyer';
    const id = `store_${Date.now()}`;

    await pool.query(
      `INSERT INTO stores (id, user_id, name, description, username, address, status, is_active, logo, email, contact)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', 0, '/images/upload_area.svg', ?, ?)`,
      [id, ownerId, name, description || '', username, address || '', email, contact || '']
    );

    const stores = await getStores();
    res.status(201).json(stores.find((s) => s.id === id));
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Username already exists' });
    }
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const isActive = status === 'approved' ? 1 : 0;
    await pool.query('UPDATE stores SET status = ?, is_active = ? WHERE id = ?', [status, isActive, req.params.id]);
    const stores = await getStores();
    const store = stores.find((s) => s.id === req.params.id);
    res.json(store);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/active', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT is_active FROM stores WHERE id = ?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Store not found' });
    const next = rows[0].is_active ? 0 : 1;
    await pool.query('UPDATE stores SET is_active = ? WHERE id = ?', [next, req.params.id]);
    res.json({ id: req.params.id, isActive: Boolean(next) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
