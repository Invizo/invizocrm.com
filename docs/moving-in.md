---
title: Move in from another CRM
description: Bring your contacts, homes, deals and notes over in one step.
---

**Settings > Move in** brings companies, contacts, leads, properties, deals and notes from your earlier software, with the links between them. You see what would happen before anything is saved, and can undo a file import for 30 days.

## With files

1. Export your records as CSV (UTF-8) or Excel. The first line has to hold the headings.
2. Open **Settings > Move in**, choose Start moving in and add all files together. The order does not matter.
3. Check for each file what it holds and which column fills which field. Exports from HubSpot and EspoCRM are recognized.
4. Run the trial. It counts new, known and refused rows, and names links that lead nowhere.
5. Choose where the deals of each stage go, then choose Bring in.

One move takes up to 10 files, 10 MB each and 20,000 rows in total. No message is sent and no rule starts.

**Try it with our files.** The folder [examples/agency](https://github.com/Invizo/invizocrm/tree/main/examples/agency) holds a small invented agency in six files. They also show you which headings work.

## Tips for your own tables

- Give every record a number in a column called ID. Other files point to it, for example with Company ID, Owner ID, Contact ID or Property ID.
- Write dates with the year first: 2026-12-26.
- People who want no emails or calls: use the columns Unsubscribed and Do not call. They stay on the list even after an undo.

## Straight from EspoCRM

Choose Connect EspoCRM on the same page. It reads your installation through its interface and changes nothing there. It also brings tasks, appointments, documents and files. This import has no undo in one step, so [make a backup](backup-and-update.html) first. [The guide for moving in](https://github.com/Invizo/invizocrm/blob/main/docs/moving-in.md) lists what comes over, and [this page](/compare/espocrm-real-estate/) helps you decide whether to switch.

> Moving in was tested with invented data. Keep your old system until you have compared the results.

## Only leads, contacts or companies

For a simple list, use Import on the page of leads, contacts or companies. It takes up to 5,000 rows.
