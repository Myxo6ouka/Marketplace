// Полностью очищает данные и загружает database/seed.sql (20 товаров с фото).
// Запуск: node scripts/reload-seed.js   Пароль всех пользователей: password123
require('dotenv').config();
const fs = require('fs');
const bcrypt = require('bcryptjs');
const { sequelize } = require('../models');

(async () => {
  const hash = await bcrypt.hash('password123', 10);
  let sql = fs.readFileSync('database/seed.sql', 'utf8')
    .replace(/CREATE EXTENSION[^;]*;/gi, '') // pgcrypto не нужен: хеш считаем здесь
    .replace(/crypt\('password123',\s*gen_salt\('bf',\s*\d+\)\)/g, `'${hash}'`)
    // база может быть в кодировке WIN1251, где нет символа «×»
    .replace(/×/g, 'x')
    // опечатки в путях к картинкам
    .replace('img/novax1pro,jpg', 'img/novax1pro.jpg')
    .replace("'img/lite14'", "'img/lite14.webp'")
    .replace('img/чехол.jpg', 'img/чехол.webp')
    .replace('img/шаблоны проект.jpg', 'img/шаблоны проект.png');
  await sequelize.query(
    'TRUNCATE users, shops, categories, products, carts, cart_items, favorites, orders, sub_orders, order_items, reviews RESTART IDENTITY CASCADE'
  );
  await sequelize.query(sql);
  const [rows] = await sequelize.query('SELECT count(*) AS products FROM products');
  console.log('Готово, товаров:', rows[0].products);
  await sequelize.close();
})().catch((e) => { console.error(e); process.exit(1); });
