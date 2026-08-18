import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { todayISO, addDays } from "../utils/dateHelpers";

export default function QuickAddSheet({ open, onClose, onAdd, projects }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [dueTime, setDueTime] = useState("");
  const [priority, setPriority] = useState("medium");
  const [project, setProject] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  if (!open) return null;

  function reset() {
    setTitle("");
    setDueDate(null);
    setDueTime("");
    setPriority("medium");
    setProject("");
    setShowAdvanced(false);
  }

  function handleAdd() {
    if (!title.trim()) return;
    onAdd({
      title: title.trim(),
      dueDate,
      dueTime: dueTime || null,
      priority,
      project: project || null,
      inInbox: !dueDate,
    });
    reset();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/30 md:items-center" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md animate-sheet-up rounded-t-sheet bg-surface p-6 shadow-lift md:rounded-card"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Add task</h2>
          <button onClick={onClose} className="rounded-full p-1 text-muted hover:bg-bg" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="What needs to be done?"
          className="w-full rounded-input border border-border bg-bg px-4 py-3 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          <Chip active={dueDate === todayISO()} onClick={() => setDueDate(todayISO())}>
            Today
          </Chip>
          <Chip active={dueDate === addDays(todayISO(), 1)} onClick={() => setDueDate(addDays(todayISO(), 1))}>
            Tomorrow
          </Chip>
          <input
            type="date"
            value={dueDate || ""}
            onChange={(e) => setDueDate(e.target.value || null)}
            className="rounded-btn border border-border bg-bg px-3 py-1.5 text-xs text-muted outline-none"
          />
        </div>

        <button
          onClick={() => setShowAdvanced((s) => !s)}
          className="mt-4 flex items-center gap-1 text-xs font-medium text-muted hover:text-text"
        >
          Advanced options
          <ChevronDown size={14} className={`transition ${showAdvanced ? "rotate-180" : ""}`} />
        </button>

        {showAdvanced && (
          <div className="mt-3 grid grid-cols-2 gap-3 animate-fade-in">
            <label className="flex flex-col gap-1 text-xs text-muted">
              Time
              <input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-text outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted">
              Category
              <select
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className="rounded-input border border-border bg-bg px-3 py-2 text-sm text-text outline-none"
              >
                <option value="">None</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="col-span-2 flex flex-col gap-1 text-xs text-muted">
              Priority
              <div className="flex gap-2">
                {["high", "medium", "low"].map((p) => (
                  <Chip key={p} active={priority === p} onClick={() => setPriority(p)}>
                    {p[0].toUpperCase() + p.slice(1)}
                  </Chip>
                ))}
              </div>
            </label>
          </div>
        )}

        <button
          onClick={handleAdd}
          disabled={!title.trim()}
          className="mt-5 w-full rounded-btn bg-primary py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Add task
        </button>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-btn border px-3 py-1.5 text-xs font-medium transition ${
        active
          ? "border-primary bg-primary/10 text-primary"
          : "border-border bg-bg text-muted hover:text-text"
      }`}
    >
      {children}
    </button>
  );
}
