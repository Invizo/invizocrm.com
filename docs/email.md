---
title: Email
description: Send from your agency, and read your mailbox next to your clients.
---

There are two parts. **Sending** is for messages from the system, such as invitations, confirmations and reminders. **Mailboxes** are your own addresses that you read and answer in InvizoCRM.

## Set up sending

1. Open **Settings > Email** as an admin.
2. Choose ToSend, Resend or your own mail server.
3. Enter the sender name, the sender address, and the key or password. With ToSend and Resend, the domain of the address must be verified there first.
4. Send the test email. When it has arrived, say so, and the service is in use.

Add the address for notices at the service as well. InvizoCRM then stops writing to addresses that do not exist.

Password links and two-step codes always use the mail server in the settings file `.env`, set with `SMTP_URL` and `MAIL_FROM`.

## Quiet hours and outbox

**Quiet hours** on the same page hold back automatic messages to clients, for example at night. What a person writes goes out at once. **Settings > Outbox** shows messages that wait or could not be sent.

## Connect a mailbox

1. Open **Settings > Mailboxes** and choose Connect a mailbox.
2. Choose Google, Microsoft or another provider with IMAP and SMTP. Many providers want an app password here.
3. Choose from which day messages are fetched.

Messages with your leads and contacts show up on their pages. All others stay visible to you alone. For an address like info@, tick that several people answer from it and choose them.

Google and Microsoft need an app that the person who runs the installation registers first. See [the guide for mailboxes](https://github.com/Invizo/invizocrm/blob/main/docs/mailboxes.md).

## Write

Open **People > Mail** or the page of a contact. An email leaves ten seconds after Send, and you can take it back until then. You can also send it later, fill it from a [template](automation.html) or add homes below the text.
