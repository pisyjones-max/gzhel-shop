# Art City Gzhel — интернет-магазин

Next.js 16, React 19, обычный CSS. Каталог: `src/data/products.json` (пока примеры).

## Запуск

    npm install
    npm run dev                  # разработка, http://localhost:3000
    npm run build && npm start   # production

## Переменные окружения (на сервере)

Скопируйте `.env.example` в `.env.local` и заполните:

- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — уведомления о заказах и заявках.
  Без них заказ принимается, но в Telegram не уходит (пишется в лог сервера).

## Что осталось сделать

- Заменить примеры в `products.json` прайсом производителя.
- Добавить реальные фото товаров, контакты, тексты про места Гжели.
