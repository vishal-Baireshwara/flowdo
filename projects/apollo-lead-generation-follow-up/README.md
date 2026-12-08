# Apollo Lead Generation & Follow-up Automation

## Overview

An n8n workflow prototype for sourcing leads through Apollo, normalizing and deduplicating records, saving leads to Google Sheets, and preparing email-first outreach with a later WhatsApp follow-up branch.

## Technology

n8n, Apollo API, HTTP Request, JavaScript Code node, Google Sheets, email, WhatsApp

## Workflow outline

1. Run a scheduled Apollo people search.
2. Normalize lead fields and remove duplicates.
3. Filter for leads with email addresses.
4. Append records to Google Sheets.
5. Process email outreach in batches with a wait between sends.
6. Check eligible records for a later WhatsApp follow-up.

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
