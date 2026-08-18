import { useState } from "react";
import { Check, Plus, Timer, Trash2, X } from "lucide-react";
import PriorityBadge from "./PriorityBadge";

export default function TaskDetailSheet({ task, projects, onClose, onUpdate, onDelete, onStartFocus }) {
  const [newSubtask, setNewSubtask] = useState("");
  if (!task) return null;

  const project = projects.find((p) => p.id === task.project);

  function update(patch) {
    onUpdate(task.id, patch);
  }

  function toggleSubtask(id) {
    update({
      subtasks: task.subtasks.map((s) => (s.id === id ? { ...s, done: !s.done } : s)),
    });
  }

  function addSubtask() {
    if (!newSubtask.trim()) return;
    update({
      subtasks: [...task.subtasks, { id: crypto.randomUUID(), title: newSubtask.trim(), done: false }],
    });
    setNewSubtask("");
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/30 md:items-center" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto animate-sheet-up rounded-t-sheet bg-surface p-6 shadow-lift md:rounded-card"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <input
            value={task.title}
            onChange={(e) => update({ title: e.target.value })}
            className="w-full bg-transparent text-lg font-semibold outline-none"
          />
          <button onClick={onClose} className="shrink-0 rounded-full p-1 text-muted hover:bg-bg" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-b border-border pb-4 text-xs">
          <select
            value={task.dueDate || ""}
            onChange={(e) => update({ dueDate: e.target.value || null })}
            className="rounded-btn border border-border bg-bg px-2 py-1 text-text"
          >
            <option value="">No date</option>
            <option value={new Date().toISOString().slice(0, 10)}>Today</option>
          </select>
          <input
            type="date"
            value={task.dueDate || ""}
            onChange={(e) => update({ dueDate: e.target.value || null })}
            className="rounded-btn border border-border bg-bg px-2 py-1 text-text"
          />
          <input
            type="time"
            value={task.dueTime || ""}
            onChange={(e) => update({ dueTime: e.target.value || null })}
            className="rounded-btn border border-border bg-bg px-2 py-1 text-text"
          />
          <select
            value={task.priority}
            onChange={(e) => update({ priority: e.target.value })}
            className="rounded-btn border border-border bg-bg px-2 py-1 text-text"
          >
            <option value="high">High priority</option>
            <option value="medium">Medium priority</option>
            <option value="low">Low priority</option>
          </select>
          <select
            value={task.project || ""}
            onChange={(e) => update({ project: e.target.value || null, inInbox: false })}
            className="rounded-btn border border-border bg-bg px-2 py-1 text-text"
          >
            <option value="">No project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {project && <PriorityBadge priority={task.priority} />}
        </div>

        <div className="mt-4">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">Notes</p>
          <textarea
            value={task.notes || ""}
            onChange={(e) => update({ notes: e.target.value })}
            placeholder="Add notes…"
            rows={3}
            className="w-full resize-none rounded-input border border-border bg-bg px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>

        <div className="mt-4">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
            Subtasks {task.subtasks.length > 0 && `(${task.subtasks.filter((s) => s.done).length}/${task.subtasks.length})`}
          </p>
          <div className="flex flex-col gap-1.5">
            {task.subtasks.map((s) => (
              <div key={s.id} className="flex items-center gap-2">
                <button
                  onClick={() => toggleSubtask(s.id)}
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${
                    s.done ? "border-primary bg-primary text-white" : "border-border"
                  }`}
                >
                  {s.done && <Check size={12} strokeWidth={3} />}
                </button>
                <span className={`text-sm ${s.done ? "text-muted line-through" : "text-text"}`}>{s.title}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSubtask()}
              placeholder="Add subtask"
              className="w-full rounded-input border border-border bg-bg px-3 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <button onClick={addSubtask} className="rounded-btn bg-primary/10 p-2 text-primary">
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2">
          <button
            onClick={() => onStartFocus(task)}
            className="flex flex-1 items-center justify-center gap-2 rounded-btn bg-primary py-2.5 text-sm font-semibold text-white shadow-soft transition hover:brightness-110"
          >
            <Timer size={16} /> Start focus
          </button>
          <button
            onClick={() => {
              onDelete(task.id);
              onClose();
            }}
            aria-label="Delete task"
            className="rounded-btn border border-border p-2.5 text-danger transition hover:bg-danger/10"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
