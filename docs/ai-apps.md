---
title: Connect AI apps (MCP)
description: Let your own AI app look things up and prepare work in InvizoCRM.
---

People can connect an AI app they already use, for example a chat assistant on their computer. It works in InvizoCRM with the rights of that person and nothing more. The connection uses MCP, the Model Context Protocol.

## What an app can do

It can read what you can read: leads, contacts, properties, requests, deals, offers, tasks, the calendar and conversations. If you tick "Also let it add things", it can add notes, tasks and leads, move a deal, and book a visit at a free time.

It can never delete or export records, send messages, or change settings and people.

## Allow it

An admin opens **Developers > MCP**, the tab Workspace, and ticks "Allow AI apps to connect". Access can be limited to some roles.

## Connect your app

1. Open **Developers > MCP** and copy the address.
2. In your AI app, add a connector, which some apps call an MCP server, and paste the address.
3. If the app opens InvizoCRM in your browser, sign in and agree. This needs an address with https.
4. If the app asks for a key instead, choose Create a key and paste it there. The key is shown once.

You see every call of the last 30 days on the same page, and can end a connection at any time. [The full guide](https://github.com/Invizo/invizocrm/blob/main/docs/ai-apps.md) has an example of a settings file.
