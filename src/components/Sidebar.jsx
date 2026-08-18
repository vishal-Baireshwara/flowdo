import { CalendarDays, Inbox, LayoutGrid, ListTodo, Settings, Plus } from "lucide-react";

const NAV = [
  { id: "today", label: "Today", icon: ListTodo },
  { id: "inbox", label: "Inbox", icon: Inbox },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "projects", label: "Projects", icon: LayoutGrid },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ screen, setScreen, onQuickAdd, inboxCount }) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-surface px-4 py-6 md:flex">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-btn bg-gradient-to-br from-primary to-accent text-white font-bold">
          F
        </div>
        <span className="text-lg font-semibold">Flowdo</span>
      </div>

      <button
        onClick={onQuickAdd}
        className="mb-6 flex items-center justify-center gap-2 rounded-btn bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:brightness-110"
      >
        <Plus size={16} /> Add task
      </button>

      <nav className="flex flex-col gap-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id)}
              className={`flex items-center justify-between rounded-btn px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-primary/10 text-primary" : "text-muted hover:bg-bg hover:text-text"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon size={17} />
                {item.label}
              </span>
              {item.id === "inbox" && inboxCount > 0 && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                  {inboxCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
