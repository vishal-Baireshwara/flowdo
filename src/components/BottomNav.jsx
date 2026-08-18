import { CalendarDays, Inbox, ListTodo, Plus, Settings } from "lucide-react";

export default function BottomNav({ screen, setScreen, onQuickAdd, inboxCount }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-border bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur md:hidden">
      <NavButton icon={ListTodo} label="Today" active={screen === "today"} onClick={() => setScreen("today")} />
      <NavButton
        icon={CalendarDays}
        label="Calendar"
        active={screen === "calendar"}
        onClick={() => setScreen("calendar")}
      />

      <button
        onClick={onQuickAdd}
        aria-label="Add task"
        className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lift transition active:scale-95"
      >
        <Plus size={26} />
      </button>

      <NavButton
        icon={Inbox}
        label="Inbox"
        active={screen === "inbox"}
        onClick={() => setScreen("inbox")}
        badge={inboxCount}
      />
      <NavButton icon={Settings} label="Settings" active={screen === "settings"} onClick={() => setScreen("settings")} />
    </nav>
  );
}

function NavButton({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className={`relative flex w-14 flex-col items-center gap-0.5 rounded-btn py-1.5 text-[11px] font-medium transition ${
        active ? "text-primary" : "text-muted"
      }`}
    >
      <Icon size={20} />
      {label}
      {badge > 0 && (
        <span className="absolute right-1 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[9px] font-bold text-white">
          {badge}
        </span>
      )}
    </button>
  );
}
