const pool = require('../db');

async function seed() {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    await conn.query('TRUNCATE TABLE ratings');
    await conn.query('TRUNCATE TABLE order_items');
    await conn.query('TRUNCATE TABLE orders');
    await conn.query('TRUNCATE TABLE coupons');
    await conn.query('TRUNCATE TABLE addresses');
    await conn.query('TRUNCATE TABLE products');
    await conn.query('TRUNCATE TABLE stores');
    await conn.query('TRUNCATE TABLE users');
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');

    await conn.query(
      `INSERT INTO users (id, name, email, image) VALUES
      ('user_admin', 'Admin User', 'admin@shopmart.local', '/images/admin_logo.jpg'),
      ('user_seller', 'Rahul Sharma', 'rahul.sharma@shopmart.local', '/images/profile_pic1.jpg'),
      ('user_buyer', 'Priya Verma', 'priya.verma@shopmart.local', '/images/profile_pic2.jpg')`
    );

    await conn.query(
      `INSERT INTO stores (id, user_id, name, description, username, address, status, is_active, logo, email, contact) VALUES
      ('store_tech', 'user_admin', 'Tech Mart',
       'Tech Mart offers quality electronics, accessories, and everyday gadgets for customers looking for reliable products at fair prices.',
       'techmart', '12 MG Road, Sector 17, Chandigarh, India', 'approved', 1, '/images/admin_logo.jpg', 'techmart@shopmart.local', '+91 98765 43210'),
      ('store_happy', 'user_seller', 'Happy Shop',
       'At Happy Shop, we believe shopping should be simple, smart, and satisfying.',
       'happyshop', '3rd Floor, City Centre, Sector 34, Chandigarh, India', 'approved', 1, '/images/happy_store.webp', 'happyshop@shopmart.local', '+91 91234 56789'),
      ('store_pending', 'user_buyer', 'Urban Gadgets',
       'Pending store application for gadgets and accessories.',
       'urbangadgets', 'Sector 22, Chandigarh, India', 'pending', 0, '/images/upload_area.svg', 'urban@shopmart.local', '+91 90000 11111')`
    );

    const products = [
      ['prod_1', 'store_happy', 'Modern table lamp', 'Modern table lamp with a sleek design.', 40, 29, '["/images/product_img1.png","/images/product_img2.png"]', 'Decoration'],
      ['prod_2', 'store_happy', 'Smart speaker gray', 'Smart speaker with a sleek design.', 50, 29, '["/images/product_img2.png"]', 'Speakers'],
      ['prod_3', 'store_happy', 'Smart watch white', 'Smart watch with a sleek design.', 60, 29, '["/images/product_img3.png"]', 'Watch'],
      ['prod_4', 'store_happy', 'Wireless headphones', 'Wireless headphones with a sleek design.', 70, 29, '["/images/product_img4.png"]', 'Headphones'],
      ['prod_5', 'store_tech', 'Smart watch black', 'Smart watch with a sleek design.', 49, 29, '["/images/product_img5.png"]', 'Watch'],
      ['prod_6', 'store_tech', 'Security Camera', 'Security Camera with a sleek design.', 59, 29, '["/images/product_img6.png"]', 'Camera'],
      ['prod_7', 'store_tech', 'Smart Pen for iPad', 'Smart Pen for iPad with a sleek design.', 89, 29, '["/images/product_img7.png"]', 'Pen'],
      ['prod_8', 'store_tech', 'Home Theater', 'Home Theater with a sleek design.', 99, 29, '["/images/product_img8.png"]', 'Theater'],
      ['prod_9', 'store_happy', 'Apple Wireless Earbuds', 'Apple Wireless Earbuds with a sleek design.', 89, 29, '["/images/product_img9.png"]', 'Earbuds'],
      ['prod_10', 'store_happy', 'Apple Smart Watch', 'Apple Smart Watch with a sleek design.', 179, 29, '["/images/product_img10.png"]', 'Watch'],
      ['prod_11', 'store_tech', 'RGB Gaming Mouse', 'RGB Gaming Mouse with a sleek design.', 39, 29, '["/images/product_img11.png"]', 'Mouse'],
      ['prod_12', 'store_tech', 'Smart Home Cleaner', 'Smart Home Cleaner with a sleek design.', 199, 29, '["/images/product_img12.png"]', 'Cleaner'],
    ];

    for (const p of products) {
      await conn.query(
        `INSERT INTO products (id, store_id, name, description, mrp, price, images, category, in_stock)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        p
      );
    }

    await conn.query(
      `INSERT INTO addresses (id, user_id, name, email, street, city, state, zip, country, phone) VALUES
      ('addr_1', 'user_buyer', 'Priya Verma', 'priya.verma@shopmart.local', '45 Sector 22', 'Chandigarh', 'Chandigarh', '160022', 'India', '9876543210')`
    );

    await conn.query(
      `INSERT INTO coupons (code, description, discount, for_new_user, for_member, is_public, expires_at) VALUES
      ('NEW20', '20% Off for New Users', 20, 1, 0, 0, '2026-12-31 00:00:00'),
      ('NEW10', '10% Off for New Users', 10, 1, 0, 0, '2026-12-31 00:00:00'),
      ('OFF20', '20% Off for All Users', 20, 0, 0, 1, '2026-12-31 00:00:00'),
      ('OFF10', '10% Off for All Users', 10, 0, 0, 1, '2026-12-31 00:00:00'),
      ('PLUS10', '10% Off for Members', 10, 0, 1, 0, '2027-03-06 00:00:00')`
    );

    await conn.query(
      `INSERT INTO orders (id, user_id, store_id, address_id, total, status, is_paid, payment_method, is_coupon_used, coupon_code) VALUES
      ('order_1', 'user_buyer', 'store_happy', 'addr_1', 214.20, 'DELIVERED', 0, 'COD', 1, 'OFF20'),
      ('order_2', 'user_buyer', 'store_tech', 'addr_1', 421.60, 'PROCESSING', 0, 'COD', 1, 'NEW20')`
    );

    await conn.query(
      `INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
      ('order_1', 'prod_1', 1, 89),
      ('order_1', 'prod_2', 1, 149),
      ('order_2', 'prod_3', 1, 229),
      ('order_2', 'prod_4', 1, 99),
      ('order_2', 'prod_5', 1, 199)`
    );

    await conn.query(
      `INSERT INTO ratings (id, product_id, user_id, rating, review) VALUES
      ('rat_1', 'prod_1', 'user_buyer', 4.2, 'Excellent quality and packaging. Highly recommend.'),
      ('rat_2', 'prod_2', 'user_seller', 5.0, 'Great product. Works perfectly.'),
      ('rat_3', 'prod_3', 'user_buyer', 4.1, 'Amazing design and value for money.'),
      ('rat_4', 'prod_4', 'user_admin', 5.0, 'Sound quality is outstanding.'),
      ('rat_5', 'prod_5', 'user_buyer', 4.3, 'Happy with the purchase overall.')`
    );

    await conn.commit();
    console.log('Sample data seeded successfully.');
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
    await pool.end();
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
