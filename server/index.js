const express = require('express');
const cors = require('cors');
require('dotenv').config();

const productsRouter = require('./routes/products');
const storesRouter = require('./routes/stores');
const ordersRouter = require('./routes/orders');
const couponsRouter = require('./routes/coupons');
const addressesRouter = require('./routes/addresses');
const ratingsRouter = require('./routes/ratings');
const dashboardRouter = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/', (_req, res) => {
  res.json({
    message: 'GoCart API is running',
    database: 'MySQL',
    endpoints: [
      '/api/products',
      '/api/stores',
      '/api/orders',
      '/api/coupons',
      '/api/addresses',
      '/api/ratings',
      '/api/dashboard/admin',
      '/api/dashboard/store',
    ],
  });
});

app.use('/api/products', productsRouter);
app.use('/api/stores', storesRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/coupons', couponsRouter);
app.use('/api/addresses', addressesRouter);
app.use('/api/ratings', ratingsRouter);
app.use('/api/dashboard', dashboardRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`GoCart backend running on http://localhost:${PORT}`);
});
