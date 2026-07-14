const express = require('express');
const pool = require('../db');
const { mapOrderBundle } = require('../utils/orderHelpers');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { userId, storeId } = req.query;
    let sql = 'SELECT id FROM orders WHERE 1=1';
    const params = [];
    if (userId) {
      sql += ' AND user_id = ?';
      params.push(userId);
    }
    if (storeId) {
      sql += ' AND store_id = ?';
      params.push(storeId);
    }
    sql += ' ORDER BY created_at DESC';

    const [rows] = await pool.query(sql, params);
    const orders = [];
    for (const row of rows) {
      orders.push(await mapOrderBundle(row.id));
    }
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const {
      userId = 'user_buyer',
      storeId,
      addressId,
      items,
      total,
      paymentMethod = 'COD',
      couponCode,
    } = req.body;

    if (!storeId || !addressId || !Array.isArray(items) || !items.length) {
      return res.status(400).json({ error: 'storeId, addressId and items are required' });
    }

    const id = `order_${Date.now()}`;
    await pool.query(
      `INSERT INTO orders (id, user_id, store_id, address_id, total, status, is_paid, payment_method, is_coupon_used, coupon_code)
       VALUES (?, ?, ?, ?, ?, 'ORDER_PLACED', 0, ?, ?, ?)`,
      [id, userId, storeId, addressId, Number(total), paymentMethod, couponCode ? 1 : 0, couponCode || null]
    );

    for (const item of items) {
      await pool.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)`,
        [id, item.productId, Number(item.quantity), Number(item.price)]
      );
    }

    res.status(201).json(await mapOrderBundle(id));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['ORDER_PLACED', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
    if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid status' });

    await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json(await mapOrderBundle(req.params.id));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
