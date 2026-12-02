// Запуск PostgreSQL без Docker: npm run db  (затем в другом терминале npm start)
// При первом запуске создаёт базу в ./pgdata, загружает схему и тестовые данные.
import EmbeddedPostgres from 'embedded-postgres';
import pg from 'pg';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import 'dotenv/config';

const dir = './pgdata';
const first = !fs.existsSync(dir);
const database = process.env.DB_NAME || 'MR';
const user = process.env.DB_USER || 'postgres';
const password = process.env.DB_PASSWORD || 'postgres';
const port = Number(process.env.DB_PORT || 5433);

const server = new EmbeddedPostgres({ databaseDir: dir, user, password, port, persistent: true });

if (first) await server.initialise();
await server.start();

if (first) {
  await server.createDatabase(database);
  const client = new pg.Client({ host: 'localhost', port, user, password, database });
  await client.connect();
  // schema.sql создан pg_dump: строки вида \restrict понимает только psql, их убираем
  const schema = fs.readFileSync('database/schema.sql', 'utf8').replace(/^\\.*$/gm, '');
  await client.query(schema);
  await client.end();
  console.log('Загружена схема');
  execFileSync(process.execPath, ['scripts/reload-seed.js'], {
    stdio: 'inherit',
    env: { ...process.env, DB_HOST: 'localhost', DB_PORT: String(port), DB_NAME: database, DB_USER: user, DB_PASSWORD: password },
  });
}

console.log(`PostgreSQL запущен на порту ${port}. Остановить: Ctrl+C`);
const stop = async () => { await server.stop(); process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
setInterval(() => {}, 1 << 30);
