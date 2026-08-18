import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMonthMatrix, todayISO } from "../utils/dateHelpers";
import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function CalendarScreen({ tasks, projects, onToggle, onOpen }) {
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [selected, setSelected] = useState(todayISO());

  const weeks = useMemo(() => getMonthMatrix(cursor.year, cursor.month), [cursor]);
  const projectFor = (id) => projects.find((p) => p.id === id);

  const tasksByDate = useMemo(() => {
    const map = {};
    for (const t of tasks) {
      if (!t.dueDate) continue;
      (map[t.dueDate] ||= []).push(t);
    }
    for (const date in map) {
      map[date].sort((a, b) => (a.dueTime || "99:99").localeCompare(b.dueTime || "99:99"));
    }
    return map;
  }, [tasks]);

  const monthLabel = new Date(cursor.year, cursor.month).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  const selectedTasks = tasksByDate[selected] || [];

  function shiftMonth(delta) {
    let month = cursor.month + delta;
    let year = cursor.year;
    if (month < 0) {
      month = 11;
      year -= 1;
    } else if (month > 11) {
      month = 0;
      year += 1;
    }
    setCursor({ year, month });
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-8 md:pb-10">
      <h1 className="mb-6 text-2xl font-bold text-text">Calendar</h1>

      <div className="rounded-card border border-border bg-card p-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between">
          <button onClick={() => shiftMonth(-1)} className="rounded-btn p-1.5 text-muted hover:bg-bg" aria-label="Previous month">
            <ChevronLeft size={18} />
          </button>
          <p className="text-sm font-semibold">{monthLabel}</p>
          <button onClick={() => shiftMonth(1)} className="rounded-btn p-1.5 text-muted hover:bg-bg" aria-label="Next month">
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-muted">
          {WEEKDAYS.map((d, i) => (
            <div key={i}>{d}</div>
          ))}
        </div>

        <div className="mt-1 flex flex-col gap-1">
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-1">
              {week.map((cell) => {
                const dayTasks = tasksByDate[cell.iso] || [];
                const isSelected = cell.iso === selected;
                const isToday = cell.iso === todayISO();
                return (
                  <button
                    key={cell.iso}
                    onClick={() => setSelected(cell.iso)}
                    className={`relative flex aspect-square flex-col items-center justify-center rounded-btn text-xs transition ${
                      isSelected
                        ? "bg-primary text-white font-semibold"
                        : isToday
                        ? "border border-primary text-primary font-semibold"
                        : cell.inMonth
                        ? "text-text hover:bg-bg"
                        : "text-muted/40"
                    }`}
                  >
                    {Number(cell.iso.slice(-2))}
                    {dayTasks.length > 0 && (
                      <span
                        className={`absolute bottom-1 h-1 w-1 rounded-full ${
                          isSelected ? "bg-white" : "bg-primary"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="mb-2.5 text-sm font-semibold text-text">
          {selected === todayISO() ? "Today" : new Date(selected + "T00:00:00").toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
        </h3>
        {selectedTasks.length === 0 ? (
          <EmptyState title="Nothing scheduled." subtitle="Pick another day, or add a task for this one." />
        ) : (
          <div className="flex flex-col gap-2">
            {selectedTasks.map((task) => (
              <TaskCard key={task.id} task={task} project={projectFor(task.project)} onToggle={onToggle} onOpen={onOpen} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
