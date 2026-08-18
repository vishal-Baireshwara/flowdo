import { Moon, Sun } from "lucide-react";

export default function Settings({ darkMode, setDarkMode, userName, setUserName, tasks }) {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-8 md:pb-10">
      <h1 className="mb-6 text-2xl font-bold text-text">Settings</h1>

      <section className="mb-6">
        <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-muted">General</h3>
        <div className="rounded-card border border-border bg-card p-4 shadow-soft">
          <label className="mb-3 flex flex-col gap-1 text-sm">
            <span className="text-muted">Your name</span>
            <input
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="rounded-input border border-border bg-bg px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </label>

          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="flex items-center gap-2 text-sm">
              {darkMode ? <Moon size={16} /> : <Sun size={16} />}
              Dark mode
            </span>
            <button
              onClick={() => setDarkMode((d) => !d)}
              className={`h-6 w-11 rounded-full transition ${darkMode ? "bg-primary" : "bg-border"}`}
              aria-pressed={darkMode}
              aria-label="Toggle dark mode"
            >
              <span
                className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                  darkMode ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      <section>
        <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-muted">Statistics</h3>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Tasks completed" value={completed} />
          <Stat label="Completion rate" value={`${rate}%`} />
        </div>
      </section>

      <p className="mt-8 text-center text-xs text-muted">Flowdo · a calm to-do app · data stored locally in your browser</p>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-card border border-border bg-card p-4 text-center shadow-soft">
      <p className="text-2xl font-bold text-primary">{value}</p>
      <p className="mt-0.5 text-xs text-muted">{label}</p>
    </div>
  );
}
