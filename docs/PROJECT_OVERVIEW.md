# Flowdo — Project Overview

## Summary

Flowdo is a calm, focused task-management web application built with React and Vite. It is designed to help users capture tasks, organize work, plan their day, and focus on one task at a time.

## Technology stack

- React 18
- Vite
- JavaScript (ES modules)
- Tailwind CSS
- Lucide React icons
- Browser localStorage for persistence

## Main features

- Today dashboard with progress and a "What's Next" task
- Quick task creation with date and priority options
- Task details, notes, subtasks, due dates, and project assignment
- Focus mode countdown timer
- Calendar view with task indicators
- Projects with customizable color and icon
- Inbox for uncategorized tasks
- Light and dark themes
- Responsive desktop and mobile navigation

## Architecture

The application is organized into:

- `src/App.jsx`: top-level application state and screen routing
- `src/components/`: reusable UI components
- `src/screens/`: Today, Inbox, Calendar, Projects, and Settings screens
- `src/utils/`: local storage and date helpers
- `src/data/`: initial sample data

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite will print the local development URL in the terminal (typically http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Current scope and limitations

- Data is stored in the browser using localStorage; there is no backend account or cross-device synchronization.
- AI task breakdown and natural-language task entry are listed as possible future extensions, not implemented features.
- Recurring tasks, habit tracking, and Supabase synchronization are also future ideas, not current features.
- This document describes the repository's documented implementation. The project should be run and manually tested before claiming that every feature works as expected.

## Possible next improvements

1. Add automated tests for task creation, editing, completion, and persistence.
2. Add accessible labels and keyboard-navigation checks.
3. Add export/import for user task data.
4. Consider authentication and backend sync only if multi-device use is needed.
5. Explore an optional AI task-breakdown feature with secure server-side API key handling.
