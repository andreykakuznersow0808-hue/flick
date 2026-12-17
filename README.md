# FLICK

Одностраничный каталог игровых мышей: поиск, фильтры, сортировка и карточки с раскрывающимися характеристиками.

## Запуск

```bash
npm ci
npm run dev
```

Gulp собирает исходники из `src/` в `app/`: `src/index.html` подключает разметку из `src/partials` через `@include`, SCSS собирается из `src/scss`, а JavaScript — из `src/js/main.js`.

Для production-сборки:

```bash
npm run build
```

## Отправка формы

Форма помощи с выбором отправляет POST-запрос в `app/mail.php`. PHP использует PHPMailer из `src/resources/phpmailer`. Перед публикацией задайте на сервере переменные окружения:

- `FLICK_SMTP_HOST` — SMTP-сервер;
- `FLICK_SMTP_USERNAME` — адрес почты отправителя;
- `FLICK_SMTP_PASSWORD` — пароль приложения или SMTP-пароль;
- `FLICK_ADMIN_EMAIL` — адрес получателя заявок.

Пароли не хранятся в проекте и не коммитятся в Git.
