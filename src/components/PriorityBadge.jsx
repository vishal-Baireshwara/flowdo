const CONFIG = {
  high: { label: "High", dot: "bg-danger", text: "text-danger" },
  medium: { label: "Medium", dot: "bg-warning", text: "text-warning" },
  low: { label: "Low", dot: "bg-muted", text: "text-muted" },
};

export default function PriorityBadge({ priority, className = "" }) {
  const cfg = CONFIG[priority] || CONFIG.low;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${cfg.text} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}

export { CONFIG as priorityConfig };
