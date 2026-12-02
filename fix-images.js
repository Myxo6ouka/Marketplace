require('dotenv').config();
const { sequelize } = require('./models');
const map = {
  'Смартфон Alpha': 'img/novax1.jpg',
  'Смартфон Beta': 'img/novax1pro.jpg',
  'Ноутбук Pro 15': 'img/aero15.jpg',
  'Ноутбук Air 13': 'img/lite14.webp',
  'Книга по Node.js': 'img/книга чистый код.jpg',
  'Куртка мужская': 'img/куртка.jpg',
  'Платье летнее': 'img/платье.jpg',
  'Блендер': 'img/p1.png',
  'Стул деревянный': 'img/p2.png',
  'Гантели 10 кг': 'img/p3.png',
};
(async () => {
  for (const [title, url] of Object.entries(map)) {
    await sequelize.query(
      'UPDATE products SET image_url = :url WHERE title = :title AND (image_url IS NULL OR image_url = \'\')',
      { replacements: { url, title } }
    );
  }
  const [rows] = await sequelize.query('SELECT id, title, image_url FROM products ORDER BY id');
  console.table(rows);
  await sequelize.close();
})();