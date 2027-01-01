---
title: Install InvizoCRM
description: Get InvizoCRM running with Docker in four steps.
---

You need Docker 28 or newer with Compose. Building the app needs about 4 GB of memory and 10 GB of free disk space. No account at any outside service is needed. For a server, see [which size we tested and what it costs](/self-hosted-real-estate-crm/).

## 1. Get the code

```sh
git clone https://github.com/Invizo/invizocrm.git
cd invizocrm
```

## 2. Make your keys

```sh
./bin/setup
```

This writes the file `.env` with new random keys. Keep a copy of it in a safe place. Without its `ENCRYPTION_KEY`, saved passwords and keys of other services cannot be read again.

## 3. Start it

```sh
docker compose up -d --wait
```

The first start builds the app and takes a few minutes.

## 4. Create your admin account

```sh
docker compose exec app pnpm setup:admin
```

Open the link this prints. It works once and for 24 hours. If the text says that an admin exists, sign in at `http://localhost:4700` instead.

The first page asks for your agency's name, country and currency. After that you are in, and can go on with the [first steps](first-steps.html).

## Good to know

- Emails go to a mail catcher at `http://localhost:47825` and reach nobody until you [set up sending](email.html).
- The app is open on your own machine only. To let others in, [put it online](put-it-online.html).
- If a port is taken, set `APP_PORT`, `DB_PORT`, `REDIS_PORT`, `STORAGE_PORT`, `MAIL_SMTP_PORT` or `MAIL_WEB_PORT` in `.env`. Change `APP_URL` and `STORAGE_PUBLIC_URL` to match.
