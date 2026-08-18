import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";

export default function Inbox({ tasks, projects, onToggle, onOpen }) {
  const inboxTasks = tasks.filter((t) => t.inInbox && !t.completed);
  const projectFor = (id) => projects.find((p) => p.id === id);

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-8 md:pb-10">
      <h1 className="mb-1 text-2xl font-bold text-text">Inbox</h1>
      <p className="mb-6 text-sm text-muted">Capture anything that's on your mind — organize it later.</p>

      {inboxTasks.length === 0 ? (
        <EmptyState title="Your inbox is empty." subtitle="Capture anything that's on your mind with the + button." />
      ) : (
        <div className="flex flex-col gap-2">
          {inboxTasks.map((task) => (
            <TaskCard key={task.id} task={task} project={projectFor(task.project)} onToggle={onToggle} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  );
}
