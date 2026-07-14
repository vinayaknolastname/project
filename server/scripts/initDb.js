const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

async function initDb() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'gocart',
    password: process.env.DB_PASSWORD || 'gocart123',
    multipleStatements: true,
  });

  const schema = fs.readFileSync(path.join(__dirname, '..', 'schema.sql'), 'utf8');
  await connection.query(schema);
  await connection.end();
  console.log('Database schema created successfully.');
}

initDb().catch((err) => {
  console.error('Failed to create schema:', err.message);
  process.exit(1);
});
