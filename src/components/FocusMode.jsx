import { useEffect, useRef, useState } from "react";
import { Pause, Play, X } from "lucide-react";

export default function FocusMode({ task, onClose, onComplete }) {
  const totalSeconds = (task?.duration || 25) * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    setSecondsLeft(totalSeconds);
    setRunning(true);
  }, [task?.id, totalSeconds]);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  if (!task) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const progress = 1 - secondsLeft / totalSeconds;
  const done = secondsLeft === 0;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg animate-fade-in">
      <button
        onClick={onClose}
        aria-label="Exit focus mode"
        className="absolute right-5 top-5 rounded-full p-2 text-muted hover:bg-surface"
      >
        <X size={20} />
      </button>

      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">Focusing on</p>
      <h1 className="mb-10 max-w-md text-center text-2xl font-semibold text-text">{task.title}</h1>

      <div className="mb-10 text-6xl font-bold tabular-nums tracking-tight text-text">
        {done ? "🎉" : `${mins}:${secs}`}
      </div>

      {!done ? (
        <>
          <button
            onClick={() => setRunning((r) => !r)}
            className="mb-8 flex items-center gap-2 rounded-btn bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-110"
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
            {running ? "Pause" : "Resume"}
          </button>

          <div className="h-1.5 w-64 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-primary transition-all duration-1000 ease-linear"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </>
      ) : (
        <button
          onClick={() => onComplete(task.id)}
          className="rounded-btn bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-110"
        >
          Mark complete
        </button>
      )}
    </div>
  );
}
