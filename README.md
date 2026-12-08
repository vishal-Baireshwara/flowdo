# Flowdo

A calm, focused to-do app — built from your spec: Today screen with "What's Next", quick add, task details with subtasks, calendar, projects, focus mode timer, dark mode, and local persistence (no backend needed to try it).

## Run it in VS Code

1. Open this folder (`flowdo`) in VS Code.
2. Open a terminal (`` Ctrl+` ``) and install dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
4. It opens automatically at `http://localhost:5173`.

That's it — edit any file in `src/` and the browser hot-reloads instantly.

## Project structure

```
src/
  App.jsx                  → top-level state + screen routing
  index.css                → theme tokens (light/dark), font
  components/
    Sidebar.jsx             → desktop left nav
    BottomNav.jsx            → mobile bottom nav + floating add button
    TaskCard.jsx              → task row used everywhere
    QuickAddSheet.jsx          → "+" add-task bottom sheet
    TaskDetailSheet.jsx         → full task editor (notes, subtasks, etc.)
    FocusMode.jsx                → distraction-free countdown timer
    PriorityBadge.jsx
    EmptyState.jsx
  screens/
    Today.jsx                → hero screen: progress, What's Next, sections
    Inbox.jsx
    CalendarScreen.jsx
    Projects.jsx
    Settings.jsx
  utils/
    storage.js                → localStorage-backed React state hook
    dateHelpers.js
  data/
    seed.js                    → sample tasks/projects on first run
```

## What's implemented from the spec

- Today screen: greeting, progress bar, "✨ What's Next" hero card, Focus Now / Today / Upcoming / Overdue sections
- Quick add with Today/Tomorrow/date chips + collapsible advanced options (time, category, priority)
- Task detail sheet: notes, subtasks with progress, due date/time, priority, project
- Focus Mode: full-screen countdown timer based on the task's estimated duration
- Calendar: month grid with task dots + day timeline below
- Projects: create your own with color + icon, tap in to see its tasks
- Inbox for uncategorized quick captures
- Settings: name, dark mode toggle, basic stats
- Design tokens straight from your spec: `#6366F1` primary, Inter font, 18px card radius, soft shadows, calm empty states
- Responsive: sidebar nav on desktop, bottom nav + floating `+` on mobile
- Data persists in the browser via `localStorage` — refresh-safe, no backend required

## Natural extensions (not yet built)

These are straightforward to add on top of this structure when you're ready:
- AI task breakdown / natural-language quick add (would call an LLM API — OpenRouter fits your existing stack)
- Recurring tasks
- Habits tracker
- Daily/weekly review screens
- Real backend sync (Supabase pairs nicely with this setup)


## Automation portfolio projects

The following n8n workflow projects are included as sanitized portfolio examples. Their workflows are inactive and require your own credentials and configuration before testing.

- [WhatsApp AI Restaurant Assistant](projects/whatsapp-ai-restaurant-assistant/README.md)
- [Telegram Barber Appointment Booking Bot](projects/telegram-barber-booking-bot/README.md)
- [Apollo Lead Generation & Follow-up Automation](projects/apollo-lead-generation-follow-up/README.md)

See [PORTFOLIO_PROJECTS.md](PORTFOLIO_PROJECTS.md) for a quick overview. These workflow exports are documentation/examples, not claims of currently running production deployments.
