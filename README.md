# Marketplace

Учебный маркетплейс с ролями покупателя, продавца и администратора.

## Стек

- Node.js и Express
- PostgreSQL
- Sequelize
- JWT и bcryptjs
- Frontend: HTML/CSS/JavaScript в `public/`

## Требования

- Node.js (рекомендуется актуальная LTS-версия)
- npm
- PostgreSQL либо конфигурация БД, поддерживаемая скриптом `npm run db`

## Быстрый запуск

1. Склонируйте репозиторий и перейдите в каталог проекта:

   ```bash
   git clone https://github.com/Myxo6ouka/Marketplace.git
   cd Marketplace
   ```

2. Установите зависимости:

   ```bash
   npm install
   ```

3. Создайте `.env` на основе примера:

   ```bash
   cp .env.example .env
   ```

   Заполните параметры подключения к PostgreSQL и задайте собственный длинный случайный `JWT_SECRET`. Не публикуйте `.env` и реальные пароли.

4. Подготовьте локальную базу данных:

   ```bash
   npm run db
   ```

   Если используете отдельный PostgreSQL, проверьте соответствие `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` и `DB_PASSWORD` в `.env`.

5. Запустите приложение:

   ```bash
   npm start
   ```

   Откройте `http://localhost:3000`. Проверка состояния API и подключения к БД: `http://localhost:3000/api/health`.

## Демо-аккаунты

При загрузке тестовых данных из `database/seed.sql` доступны следующие учётные записи. Пароль у всех — `password123`.

| Роль | Email |
|---|---|
| Администратор | `admin@shop.test` |
| Продавец | `seller1@shop.test` |
| Продавец | `seller2@shop.test` |
| Продавец (магазин заблокирован) | `seller3@shop.test` |
| Покупатель | `buyer1@shop.test` |
| Покупатель | `buyer2@shop.test` |
| Покупатель | `buyer3@shop.test` |

Демо-пароли предназначены только для локальной разработки. Не используйте их в опубликованном окружении.

## Документация

- [API.md](./API.md) — HTTP API, роли и форматы запросов.
- [docs/PROJECT_DOCS.md](./docs/PROJECT_DOCS.md) — архитектура и сценарии проекта.
