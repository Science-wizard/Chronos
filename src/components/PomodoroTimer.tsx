import { useCallback, useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon, ResetIcon } from "./Icons";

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
    if (!running) {
      clear();
      return;
    }
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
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
        setRunning(false);
      } else {
        setMode("work");
        setSecondsLeft(WORK_SECONDS);
        setRunning(false);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [secondsLeft, mode]);

  const total = mode === "work" ? WORK_SECONDS : BREAK_SECONDS;
  const progress = ((total - secondsLeft) / total) * 100;
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  const reset = () => {
    setRunning(false);
    setMode("work");
    setSecondsLeft(WORK_SECONDS);
  };

  const switchMode = (next: Mode) => {
    setRunning(false);
    setMode(next);
    setSecondsLeft(next === "work" ? WORK_SECONDS : BREAK_SECONDS);
  };

  return (
    <div className="bg-white rounded-3xl border border-line/70 p-6 sm:p-8 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm font-semibold tracking-wide text-gold uppercase mb-1">Focus tool</p>
          <h3 className="font-serif text-2xl sm:text-3xl text-ink tracking-tight">Pomodoro Timer</h3>
        </div>
        <div className="text-sm text-ink-muted">
          <span className="font-semibold text-ink">{sessions}</span> session{sessions !== 1 ? "s" : ""} done
        </div>
      </div>

      <div className="flex gap-2 mb-8">
        {(["work", "break"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              mode === m ? "bg-ink text-paper" : "bg-paper-deep text-ink-soft hover:text-ink"
            }`}
          >
            {m === "work" ? "Focus 25m" : "Break 5m"}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-56 h-56 sm:w-64 sm:h-64">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r={radius} fill="none" stroke="var(--color-paper-deep)" strokeWidth="10" />
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={mode === "work" ? "var(--color-accent)" : "var(--color-sage)"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-serif text-5xl sm:text-6xl text-ink tracking-tight tabular-nums">
              {formatTime(secondsLeft)}
            </span>
            <span className="text-sm font-medium text-ink-muted mt-1 uppercase tracking-wider">
              {mode === "work" ? "Focus time" : "Break time"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-8">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-colors ${
              mode === "work" ? "bg-accent hover:bg-accent-deep" : "bg-sage hover:bg-sage/90"
            }`}
          >
            {running ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
            {running ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-ink-soft border border-line hover:text-ink hover:border-ink/30 transition-colors"
            aria-label="Reset timer"
          >
            <ResetIcon className="w-5 h-5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}