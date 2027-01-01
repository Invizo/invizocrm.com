---
title: Put it online
description: Give your team and clients a safe address.
---

A new installation is open on its own machine only. To let others in, you need a server, a domain and a web server with HTTPS in front. An example with Caddy is on the page about [the Docker Compose file](/real-estate-crm-docker/#address).

1. Point two addresses to your server, one for the app and one for files, for example `crm.example.com` and `files.example.com`.
2. Put a web server with HTTPS, such as Caddy or nginx, in front. Send the first address to port 4700 and the second to port 47900.
3. Let it set the header `X-Forwarded-For` to the address of the visitor. InvizoCRM uses it to limit repeated sign-in attempts.
4. Set these values in `.env`:

```sh
APP_URL=https://crm.example.com
STORAGE_PUBLIC_URL=https://files.example.com
SMTP_URL=smtps://user:password@mail.example.com:465
MAIL_FROM="Your agency <crm@example.com>"
```

5. Start it again with `docker compose up -d --wait`.

An example for Caddy, which gets the certificates by itself:

```text
crm.example.com {
  reverse_proxy 127.0.0.1:4700
}
files.example.com {
  reverse_proxy 127.0.0.1:47900
}
```

## Before you invite others

- Turn on two-step sign-in for admins.
- Keep all other ports closed to the internet.
- Set up a [daily backup](backup-and-update.html) and try to restore it once.

## Optional services

| Setting in `.env` | What it does |
| --- | --- |
| `MAP_STYLE_URL` | Shows maps |
| `GEOCODER_URL` | Finds the position of an address |
| `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` | Lets people connect Google calendars and mailboxes |
| `MICROSOFT_CLIENT_ID` and `MICROSOFT_CLIENT_SECRET` | The same for Microsoft |

[What data goes where](https://github.com/Invizo/invizocrm/blob/main/docs/data-flows.md) lists what each service receives.
