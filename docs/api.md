---
title: API and webhooks
description: Connect your own tools and get told when something happens.
---

## Make a key

1. Open **Developers > API** as an admin and choose New key.
2. Give it a name. Tick the right to change records only if the tool needs it.
3. Copy the key. It is shown once.

The key works in your name. Make one for each tool, so you can withdraw one without stopping the others.

## Use it

Send the key with every request:

```sh
curl https://crm.example.com/api/v1/leads \
  -H "Authorization: Bearer YOUR_KEY"
```

The API covers leads, contacts, companies, properties, requests, deals, offers, events, tasks and notes. The complete description for your version is in the app under **Developers > API**, in the documentation there, and as an [OpenAPI file](https://github.com/Invizo/invizocrm/blob/main/docs/openapi.json). Over the limit, the answer is 429, and `Retry-After` says how long to wait.

## Webhooks

A webhook tells your system when something happens, such as a new lead or a solved conversation.

1. Under **Developers > API**, choose Add webhook.
2. Enter your https address and choose the events.
3. Copy the secret and use it to check the signature of each request.
4. Choose Send test.

Your system has to answer within 10 seconds. A failed delivery is tried again four times. After ten failures in a row the webhook pauses. [The guide for webhooks](https://github.com/Invizo/invizocrm/blob/main/docs/support-webhooks.md) lists the events and shows how to check a signature.

## Integrations

**Developers > Integrations** lists every outside service, what is sent there, and whether it works.
