import { useState } from "react";
import * as Icons from "lucide-react";
import { Plus } from "lucide-react";
import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";

const ICON_CHOICES = ["GraduationCap", "Rocket", "Home", "Briefcase", "Heart", "Dumbbell", "BookOpen", "Code2"];
const COLOR_CHOICES = ["#6366F1", "#8B5CF6", "#22C55E", "#F59E0B", "#EF4444", "#0EA5E9"];

export default function Projects({ tasks, projects, onToggle, onOpen, onAddProject }) {
  const [openId, setOpenId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState(ICON_CHOICES[0]);
  const [color, setColor] = useState(COLOR_CHOICES[0]);

  const activeProject = projects.find((p) => p.id === openId);

  function countFor(id) {
    return tasks.filter((t) => t.project === id && !t.completed).length;
  }

  function submit() {
    if (!name.trim()) return;
    onAddProject({ id: crypto.randomUUID(), name: name.trim(), icon, color });
    setName("");
    setCreating(false);
  }

  if (activeProject) {
    const projectTasks = tasks.filter((t) => t.project === activeProject.id);
    return (
      <div className="mx-auto max-w-2xl px-4 pb-28 pt-8 md:pb-10">
        <button onClick={() => setOpenId(null)} className="mb-4 text-sm font-medium text-primary">
          ← All projects
        </button>
        <h1 className="mb-6 flex items-center gap-2 text-2xl font-bold text-text">
          <span className="h-3 w-3 rounded-full" style={{ background: activeProject.color }} />
          {activeProject.name}
        </h1>
        {projectTasks.length === 0 ? (
          <EmptyState title="No tasks yet." subtitle="Tasks you add to this project will show up here." />
        ) : (
          <div className="flex flex-col gap-2">
            {projectTasks.map((task) => (
              <TaskCard key={task.id} task={task} project={activeProject} onToggle={onToggle} onOpen={onOpen} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-8 md:pb-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">Projects</h1>
        <button
          onClick={() => setCreating((c) => !c)}
          className="flex items-center gap-1.5 rounded-btn bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary"
        >
          <Plus size={15} /> New
        </button>
      </div>

      {creating && (
        <div className="mb-5 rounded-card border border-border bg-card p-4 shadow-soft animate-fade-in">
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Project name"
            className="w-full rounded-input border border-border bg-bg px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {COLOR_CHOICES.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`h-6 w-6 rounded-full transition ${color === c ? "ring-2 ring-offset-2 ring-primary" : ""}`}
                style={{ background: c }}
                aria-label={`Color ${c}`}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {ICON_CHOICES.map((name) => {
              const Icon = Icons[name];
              return (
                <button
                  key={name}
                  onClick={() => setIcon(name)}
                  className={`rounded-btn border p-2 transition ${
                    icon === name ? "border-primary bg-primary/10 text-primary" : "border-border text-muted"
                  }`}
                >
                  <Icon size={16} />
                </button>
              );
            })}
          </div>
          <button
            onClick={submit}
            className="mt-3 w-full rounded-btn bg-primary py-2 text-sm font-semibold text-white"
          >
            Create project
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {projects.map((p) => {
          const Icon = Icons[p.icon] || Icons.Folder;
          return (
            <button
              key={p.id}
              onClick={() => setOpenId(p.id)}
              className="flex items-center gap-3 rounded-card border border-border bg-card p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-btn"
                style={{ background: `${p.color}1A`, color: p.color }}
              >
                <Icon size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-text">{p.name}</p>
                <p className="text-xs text-muted">{countFor(p.id)} tasks</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
