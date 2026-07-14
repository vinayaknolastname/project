const express = require('express');
const pool = require('../db');
const { mapRating } = require('../utils/mappers');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { productId, storeId } = req.query;
    let sql = `SELECT r.*, u.name AS user_name, u.image AS user_image,
                      p.name AS product_name, p.category AS product_category
               FROM ratings r
               JOIN users u ON u.id = r.user_id
               JOIN products p ON p.id = r.product_id
               WHERE 1=1`;
    const params = [];

    if (productId) {
      sql += ' AND r.product_id = ?';
      params.push(productId);
    }
    if (storeId) {
      sql += ' AND p.store_id = ?';
      params.push(storeId);
    }

    sql += ' ORDER BY r.created_at DESC';
    const [rows] = await pool.query(sql, params);
    res.json(rows.map((r) => mapRating(r)));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { productId, rating, review, orderId, userId = 'user_buyer' } = req.body;
    if (!productId || !rating) return res.status(400).json({ error: 'productId and rating are required' });

    const id = `rat_${Date.now()}`;
    await pool.query(
      `INSERT INTO ratings (id, product_id, user_id, order_id, rating, review)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, productId, userId, orderId || null, Number(rating), review || '']
    );

    const [rows] = await pool.query(
      `SELECT r.*, u.name AS user_name, u.image AS user_image,
              p.name AS product_name, p.category AS product_category
       FROM ratings r
       JOIN users u ON u.id = r.user_id
       JOIN products p ON p.id = r.product_id
       WHERE r.id = ?`,
      [id]
    );
    res.status(201).json(mapRating(rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
