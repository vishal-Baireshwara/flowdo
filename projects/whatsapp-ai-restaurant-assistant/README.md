# WhatsApp AI Restaurant Assistant

## Overview

An n8n-based WhatsApp customer-support and ordering assistant. The workflow connects an AI Agent to menu, FAQ and order-recording Google Sheets tools, then sends the generated response through WhatsApp.

## Technology

n8n, WhatsApp Business Cloud API, AI Agent / LLM node, Google Sheets

## Workflow outline

1. Receive an incoming WhatsApp message.
2. Pass the message to an AI Agent.
3. Connect the agent to Google Sheets tools for menu, FAQ and order records.
4. Send the generated response back through WhatsApp.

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
