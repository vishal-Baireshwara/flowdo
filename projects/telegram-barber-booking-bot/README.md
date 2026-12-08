# Telegram Barber Appointment Booking Bot

## Overview

An n8n Telegram bot demo that handles basic shop enquiries and appointment requests, then records booking details in Google Sheets.

## Technology

n8n, Telegram Bot API, Google Sheets

## Workflow outline

1. Receive a Telegram message.
2. Route common commands such as booking, prices, timings and location.
3. Parse a booking request in the demonstrated name/date/time format.
4. Append booking details to Google Sheets and send a confirmation.

## Status and limitations

- This is a portfolio copy of the workflow provided for review; it has not been reconnected to live accounts or re-tested after export.
- The workflow is inactive by default.
- Credential objects, webhook IDs, account-specific identifiers and private contact details have been removed.
- Replace the placeholder Google Sheets and messaging values, reconnect your own credentials, and test with dummy data before enabling any trigger.
- Do not activate automated outreach until consent, applicable platform policies, rate limits and message templates have been reviewed.

## Import into n8n

1. Download `workflow.json` from this folder.
2. In n8n, import the file as a workflow.
3. Reconnect each required credential using your own accounts.
4. Replace placeholders and verify every node with test data.
5. Keep the workflow inactive until all tests pass.
