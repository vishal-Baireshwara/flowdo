# Vishal B — Portfolio Projects

This repository contains the Flowdo task-management application and selected automation workflow projects.

## Automation projects

| Project | What it demonstrates | Status |
|---|---|---|
| [WhatsApp AI Restaurant Assistant](projects/whatsapp-ai-restaurant-assistant/README.md) | AI Agent connected to menu, FAQ and order-recording Google Sheets tools, with WhatsApp messaging | Inactive export; needs credential reconnection and testing |
| [Telegram Barber Appointment Booking Bot](projects/telegram-barber-booking-bot/README.md) | Telegram command routing, appointment data parsing, Google Sheets booking records | Demo export; needs credential reconnection and testing |
| [Apollo Lead Generation & Follow-up Automation](projects/apollo-lead-generation-follow-up/README.md) | Apollo API search, lead normalization, deduplication, Sheets storage and outreach branches | Prototype; placeholders remain and live services are untested |

## Existing application

- [Flowdo](README.md): React + Vite task-management app with local browser persistence.

## Security and accuracy notes

- Workflow exports have had credential objects, webhook identifiers and account-specific values removed or replaced with placeholders.
- Never commit API keys, access tokens, passwords, private customer data or client setup documents.
- Reconnect your own credentials and test each workflow with dummy data before enabling it.
- The portfolio descriptions distinguish workflow design from live deployment. No claim is made that the exported n8n workflows are currently active or production-tested.
