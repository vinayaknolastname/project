const express = require('express');
const pool = require('../db');
const { mapRating } = require('../utils/mappers');

const router = express.Router();

router.get('/admin', async (_req, res) => {
  try {
    const [[{ products }]] = await pool.query('SELECT COUNT(*) AS products FROM products');
    const [[{ stores }]] = await pool.query(`SELECT COUNT(*) AS stores FROM stores WHERE status = 'approved'`);
    const [[{ orders }]] = await pool.query('SELECT COUNT(*) AS orders FROM orders');
    const [[{ revenue }]] = await pool.query('SELECT COALESCE(SUM(total), 0) AS revenue FROM orders');
    const [allOrders] = await pool.query('SELECT created_at AS createdAt, total FROM orders ORDER BY created_at ASC');

    res.json({
      products: Number(products),
      stores: Number(stores),
      orders: Number(orders),
      revenue: Number(revenue).toFixed(2),
      allOrders: allOrders.map((o) => ({ createdAt: o.createdAt, total: Number(o.total) })),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/store', async (req, res) => {
  try {
    const storeId = req.query.storeId || 'store_happy';

    const [[{ totalProducts }]] = await pool.query(
      'SELECT COUNT(*) AS totalProducts FROM products WHERE store_id = ?',
      [storeId]
    );
    const [[{ totalOrders }]] = await pool.query(
      'SELECT COUNT(*) AS totalOrders FROM orders WHERE store_id = ?',
      [storeId]
    );
    const [[{ totalEarnings }]] = await pool.query(
      'SELECT COALESCE(SUM(total), 0) AS totalEarnings FROM orders WHERE store_id = ?',
      [storeId]
    );

    const [ratingRows] = await pool.query(
      `SELECT r.*, u.name AS user_name, u.image AS user_image,
              p.name AS product_name, p.category AS product_category, p.id AS product_id
       FROM ratings r
       JOIN users u ON u.id = r.user_id
       JOIN products p ON p.id = r.product_id
       WHERE p.store_id = ?
       ORDER BY r.created_at DESC`,
      [storeId]
    );

    res.json({
      totalProducts: Number(totalProducts),
      totalOrders: Number(totalOrders),
      totalEarnings: Number(totalEarnings),
      ratings: ratingRows.map((r) => mapRating(r)),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
