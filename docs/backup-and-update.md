---
title: Backup, update and health
description: Keep your data safe and your installation up to date.
---

## Make a backup

```sh
./bin/backup
```

This saves the database and all files into a new folder under `backups/`. The app keeps running. Run it every night, for example with `cron`, and copy the folder to another machine.

The file `.env` is not in the backup, because it holds the keys that open it. Keep a copy somewhere else.

## Restore it

On an empty installation of the same or a newer version, put the old `.env` in place and run:

```sh
./bin/restore backups/2026-12-26-0300
docker compose up -d --wait
```

Nothing is sent until an admin turns sending on under **Settings > Health**. Make sure the old installation is off before that. Try a restore on a second machine once, so you know that your backup works.

## Update

1. Read the [release notes](https://github.com/Invizo/invizocrm/blob/main/CHANGELOG.md) and make a backup.
2. Run this in the folder of InvizoCRM:

```sh
git pull
docker compose build
docker compose up -d --wait
```

The database is brought up to date before the new version starts. If you use the ready-made image instead of building it, take [the commands for the image](/self-hosted-real-estate-crm/#backup).

Does `git pull` say "You are not currently on a branch"? Then you installed from a fixed version, as the page on GitHub used to say. Run `git switch main` once and start again. Your data and your `.env` stay as they are.

## See if everything works

**Settings > Health** shows each part: database, queue, background work, file storage and connected services. If something stands still, it says what waits and what to do. **Settings > Failed jobs** lists work that failed five times and lets you run it again.

## Data

**Settings > Data** has two things for admins:

- how long leads and conversations without activity are kept before names and texts are removed
- a download with every record, conversation and document of your workspace, which another InvizoCRM can load
