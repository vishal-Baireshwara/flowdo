import { Sparkles } from "lucide-react";

export default function EmptyState({ title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-card border border-dashed border-border py-14 text-center">
      <Sparkles className="text-primary" size={22} />
      <p className="text-sm font-medium text-text">{title}</p>
      {subtitle && <p className="max-w-xs text-xs text-muted">{subtitle}</p>}
    </div>
  );
}
