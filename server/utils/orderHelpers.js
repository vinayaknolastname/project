const pool = require('../db');
const { mapUser, mapAddress, mapCoupon, mapProduct, mapStore, parseImages } = require('./mappers');

async function mapOrderBundle(orderId) {
  const [orders] = await pool.query('SELECT * FROM orders WHERE id = ?', [orderId]);
  const order = orders[0];
  if (!order) return null;

  const [[user]] = await pool.query('SELECT * FROM users WHERE id = ?', [order.user_id]);
  const [[address]] = await pool.query('SELECT * FROM addresses WHERE id = ?', [order.address_id]);
  const [[store]] = await pool.query('SELECT * FROM stores WHERE id = ?', [order.store_id]);

  let coupon = null;
  if (order.coupon_code) {
    const [coupons] = await pool.query('SELECT * FROM coupons WHERE code = ?', [order.coupon_code]);
    coupon = mapCoupon(coupons[0]);
  }

  const [items] = await pool.query(
    `SELECT oi.*, p.* FROM order_items oi
     JOIN products p ON p.id = oi.product_id
     WHERE oi.order_id = ?`,
    [orderId]
  );

  return {
    id: order.id,
    total: Number(order.total),
    status: order.status,
    userId: order.user_id,
    storeId: order.store_id,
    addressId: order.address_id,
    isPaid: Boolean(order.is_paid),
    paymentMethod: order.payment_method,
    createdAt: order.created_at,
    updatedAt: order.updated_at,
    isCouponUsed: Boolean(order.is_coupon_used),
    coupon,
    orderItems: items.map((item) => ({
      orderId: order.id,
      productId: item.product_id,
      quantity: item.quantity,
      price: Number(item.price),
      product: {
        id: item.product_id,
        name: item.name,
        description: item.description,
        mrp: Number(item.mrp),
        price: Number(item.price),
        images: parseImages(item.images),
        category: item.category,
        storeId: item.store_id,
        inStock: Boolean(item.in_stock),
      },
    })),
    address: mapAddress(address),
    user: mapUser(user),
    store: mapStore(store),
  };
}

module.exports = { mapOrderBundle };
