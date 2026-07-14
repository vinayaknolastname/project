const express = require('express');
const pool = require('../db');
const { mapProduct, mapStore, mapUser, mapRating } = require('../utils/mappers');

const router = express.Router();

async function getRatingsForProduct(productId) {
  const [rows] = await pool.query(
    `SELECT r.*, u.name AS user_name, u.image AS user_image
     FROM ratings r
     JOIN users u ON u.id = r.user_id
     WHERE r.product_id = ?`,
    [productId]
  );
  return rows.map((r) => mapRating(r));
}

async function getStoreById(storeId) {
  const [rows] = await pool.query(
    `SELECT s.*, u.id AS uid, u.name AS uname, u.email AS uemail, u.image AS uimage
     FROM stores s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = ?`,
    [storeId]
  );
  if (!rows[0]) return null;
  const row = rows[0];
  return mapStore(row, mapUser({ id: row.uid, name: row.uname, email: row.uemail, image: row.uimage }));
}

router.get('/', async (req, res) => {
  try {
    const { storeId, username, search } = req.query;
    let sql = `SELECT p.* FROM products p JOIN stores s ON s.id = p.store_id WHERE s.status = 'approved' AND s.is_active = 1`;
    const params = [];

    if (storeId) {
      sql += ' AND p.store_id = ?';
      params.push(storeId);
    }
    if (username) {
      sql += ' AND s.username = ?';
      params.push(username);
    }
    if (search) {
      sql += ' AND (p.name LIKE ? OR p.category LIKE ? OR p.description LIKE ?)';
      const q = `%${search}%`;
      params.push(q, q, q);
    }

    sql += ' ORDER BY p.created_at DESC';
    const [rows] = await pool.query(sql, params);

    const products = [];
    for (const row of rows) {
      const store = await getStoreById(row.store_id);
      const ratings = await getRatingsForProduct(row.id);
      products.push(mapProduct(row, store, ratings));
    }

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Product not found' });

    const store = await getStoreById(rows[0].store_id);
    const ratings = await getRatingsForProduct(rows[0].id);
    res.json(mapProduct(rows[0], store, ratings));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, description, mrp, price, category, storeId, images } = req.body;
    if (!name || !storeId) return res.status(400).json({ error: 'name and storeId are required' });

    const id = `prod_${Date.now()}`;
    const imageList = Array.isArray(images) && images.length ? images : ['/images/product_img1.png'];

    await pool.query(
      `INSERT INTO products (id, store_id, name, description, mrp, price, images, category, in_stock)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [id, storeId, name, description || '', Number(mrp), Number(price), JSON.stringify(imageList), category || 'Others']
    );

    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    const store = await getStoreById(storeId);
    res.status(201).json(mapProduct(rows[0], store, []));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/stock', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT in_stock FROM products WHERE id = ?', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Product not found' });

    const next = rows[0].in_stock ? 0 : 1;
    await pool.query('UPDATE products SET in_stock = ? WHERE id = ?', [next, req.params.id]);
    res.json({ id: req.params.id, inStock: Boolean(next) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
