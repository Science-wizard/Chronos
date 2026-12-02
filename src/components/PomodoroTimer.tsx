import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Timer } from "lucide-react";

const WORK_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;
type Mode = "work" | "break";

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function PomodoroTimer() {
  const [mode, setMode] = useState<Mode>("work");
  const [secondsLeft, setSecondsLeft] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const clear = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!running) { clear(); return; }
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return clear;
  }, [running, clear]);

  useEffect(() => {
    if (secondsLeft !== 0) return;
    const id = window.setTimeout(() => {
      if (mode === "work") {
        setSessions((s) => s + 1);
        setMode("break");
        setSecondsLeft(BREAK_SECONDS);
      } else {
        setMode("work");
        setSecondsLeft(WORK_SECONDS);
      }
      setRunning(false);
    }, 0);
    return () => window.clearTimeout(id);
  }, [secondsLeft, mode]);

  const total = mode === "work" ? WORK_SECONDS : BREAK_SECONDS;
  const progress = ((total - secondsLeft) / total) * 100;
  const r = 88;
  const c = 2 * Math.PI * r;
  const dashOffset = c - (progress / 100) * c;

  const reset = () => { setRunning(false); setMode("work"); setSecondsLeft(WORK_SECONDS); };
  const switchMode = (next: Mode) => { setRunning(false); setMode(next); setSecondsLeft(next === "work" ? WORK_SECONDS : BREAK_SECONDS); };

  return (
    <div className="panel p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center"><Timer size={18} /></div>
          <div>
            <p className="text-xs font-medium tracking-wide text-text-muted uppercase">Focus tool</p>
            <h3 className="text-lg font-semibold">Pomodoro Timer</h3>
          </div>
        </div>
        <div className="text-sm text-text-muted"><span className="font-semibold text-text-primary">{sessions}</span> sessions</div>
      </div>

      <div className="flex gap-2 mb-8">
        {(["work", "break"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === m ? "bg-accent-soft text-accent border border-accent/20" : "bg-bg-secondary text-text-secondary hover:text-text-primary border border-transparent"
            }`}
          >
            {m === "work" ? "Focus 25m" : "Break 5m"}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-52 h-52 sm:w-60 sm:h-60">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r={r} fill="none" stroke="var(--color-surface-elevated)" strokeWidth="8" />
            <circle
              cx="100" cy="100" r={r} fill="none"
              stroke={mode === "work" ? "var(--color-accent)" : "var(--color-success)"}
              strokeWidth="8" strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl sm:text-6xl font-semibold text-text-primary tracking-tight tabular-nums">{formatTime(secondsLeft)}</span>
            <span className="text-xs font-medium text-text-muted mt-2 uppercase tracking-wider">{mode === "work" ? "Focus" : "Break"}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-8">
          <button
            type="button"
            onClick={() => setRunning((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm bg-accent text-bg hover:bg-[#9B9CF8] transition-colors"
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
            {running ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm text-text-secondary border border-border hover:text-text-primary hover:bg-surface-hover transition-colors"
          >
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}