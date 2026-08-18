import { Check } from "lucide-react";
import PriorityBadge from "./PriorityBadge";
import { formatFriendlyDate, formatTime12 } from "../utils/dateHelpers";

export default function TaskCard({ task, project, onToggle, onOpen }) {
  const subDone = task.subtasks?.filter((s) => s.done).length ?? 0;
  const subTotal = task.subtasks?.length ?? 0;
  const overdue = task.dueDate && !task.completed && task.dueDate < new Date().toISOString().slice(0, 10);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => e.key === "Enter" && onOpen(task)}
      className="group flex items-start gap-3 rounded-card border border-border bg-card px-4 py-3.5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift cursor-pointer"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle(task.id);
        }}
        aria-label={task.completed ? "Mark task incomplete" : "Mark task complete"}
        aria-pressed={task.completed}
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
          task.completed
            ? "border-primary bg-primary text-white animate-check-pop"
            : "border-border hover:border-primary"
        }`}
      >
        {task.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-[15px] font-medium leading-snug ${
            task.completed ? "text-muted line-through decoration-1" : "text-text"
          }`}
        >
          {task.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          {project && (
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.color }} />
              {project.name}
            </span>
          )}
          {task.dueDate && (
            <span className={overdue ? "font-medium text-danger" : ""}>
              {formatFriendlyDate(task.dueDate)}
              {task.dueTime ? ` · ${formatTime12(task.dueTime)}` : ""}
            </span>
          )}
          {task.duration && <span>{task.duration} min</span>}
          {subTotal > 0 && (
            <span>
              {subDone}/{subTotal} done
            </span>
          )}
          {!task.completed && <PriorityBadge priority={task.priority} />}
        </div>
      </div>
    </div>
  );
}
