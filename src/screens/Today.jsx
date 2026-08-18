import { useMemo } from "react";
import { Timer } from "lucide-react";
import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";
import { greeting, formatHeaderDate, isPast, isToday, todayISO, formatTime12 } from "../utils/dateHelpers";

export default function Today({ tasks, projects, onToggle, onOpen, onStartFocus, userName }) {
  const today = todayISO();

  const { focusTask, focusNow, todayTasks, upcoming, overdue, completedToday, totalToday } = useMemo(() => {
    const active = tasks.filter((t) => !t.completed);
    const overdue = active.filter((t) => t.dueDate && isPast(t.dueDate));
    const todayTasks = active.filter((t) => t.dueDate && isToday(t.dueDate));
    const upcoming = active
      .filter((t) => t.dueDate && t.dueDate > today)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 6);
    const focusNow = [...overdue, ...todayTasks].filter((t) => t.priority === "high").slice(0, 3);
    const focusTask = focusNow[0] || todayTasks[0] || overdue[0] || null;

    const allToday = tasks.filter((t) => t.dueDate && isToday(t.dueDate));
    const completedToday = allToday.filter((t) => t.completed).length;

    return { focusTask, focusNow, todayTasks, upcoming, overdue, completedToday, totalToday: allToday.length };
  }, [tasks, today]);

  const pct = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;
  const projectFor = (id) => projects.find((p) => p.id === id);

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4 pb-28 pt-8 md:pb-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text md:text-[28px]">
          {greeting()}{userName ? `, ${userName}` : ""} 👋
        </h1>
        <p className="mt-1 text-sm text-muted">{formatHeaderDate()}</p>

        {totalToday > 0 && (
          <div className="mt-4">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-muted">
              {completedToday} of {totalToday} tasks completed · {pct}%
            </p>
          </div>
        )}
      </div>

      {/* What's Next hero card */}
      {focusTask ? (
        <div className="rounded-card bg-gradient-to-br from-primary to-accent p-6 text-white shadow-lift">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-white/80">
            ✨ What's next?
          </p>
          <h2 className="text-xl font-bold">{focusTask.title}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/85">
            {focusTask.duration && <span>{focusTask.duration} min</span>}
            <span className="capitalize">{focusTask.priority} priority</span>
            {focusTask.dueTime && <span>Due {formatTime12(focusTask.dueTime)}</span>}
          </div>
          <button
            onClick={() => onStartFocus(focusTask)}
            className="mt-4 flex items-center gap-2 rounded-btn bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-soft transition hover:brightness-95"
          >
            <Timer size={16} /> Start focus
          </button>
        </div>
      ) : (
        <EmptyState title="You're all caught up! ✨" subtitle="Enjoy your free time — nothing urgent on the board." />
      )}

      {/* Sections */}
      {overdue.length > 0 && (
        <Section title="⚠️ Overdue" tasks={overdue} projects={projects} onToggle={onToggle} onOpen={onOpen} projectFor={projectFor} />
      )}
      {focusNow.length > 1 && (
        <Section
          title="🔥 Focus now"
          tasks={focusNow.filter((t) => t.id !== focusTask?.id)}
          projects={projects}
          onToggle={onToggle}
          onOpen={onOpen}
          projectFor={projectFor}
        />
      )}
      <Section
        title="📅 Today"
        tasks={todayTasks}
        projects={projects}
        onToggle={onToggle}
        onOpen={onOpen}
        projectFor={projectFor}
        emptyText="Nothing else scheduled for today."
      />
      {upcoming.length > 0 && (
        <Section title="⏰ Upcoming" tasks={upcoming} projects={projects} onToggle={onToggle} onOpen={onOpen} projectFor={projectFor} />
      )}
    </div>
  );
}

function Section({ title, tasks, onToggle, onOpen, projectFor, emptyText }) {
  return (
    <div>
      <h3 className="mb-2.5 text-sm font-semibold text-text">{title}</h3>
      {tasks.length === 0 && emptyText ? (
        <p className="text-xs text-muted">{emptyText}</p>
      ) : (
        <div className="flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} project={projectFor(task.project)} onToggle={onToggle} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  );
}
