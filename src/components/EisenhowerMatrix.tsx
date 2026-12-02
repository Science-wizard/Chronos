import { useState } from "react";

type Quadrant = "do" | "schedule" | "delegate" | "eliminate";

interface Task {
  id: number;
  text: string;
  quadrant: Quadrant | null;
}

const quadrants: { id: Quadrant; title: string; subtitle: string; color: string; bg: string }[] = [
  { id: "do", title: "Do", subtitle: "Urgent & Important", color: "text-accent-deep", bg: "bg-accent-soft/40" },
  { id: "schedule", title: "Schedule", subtitle: "Important, Not Urgent", color: "text-sage", bg: "bg-sage-soft/40" },
  { id: "delegate", title: "Delegate", subtitle: "Urgent, Not Important", color: "text-gold", bg: "bg-gold-soft/40" },
  { id: "eliminate", title: "Eliminate", subtitle: "Neither", color: "text-slate", bg: "bg-slate-soft/40" },
];

const starters: Task[] = [
  { id: 1, text: "Study for Friday's exam", quadrant: null },
  { id: 2, text: "Reply to group chat", quadrant: null },
  { id: 3, text: "Plan semester project", quadrant: null },
  { id: 4, text: "Scroll social media", quadrant: null },
];

export function EisenhowerMatrix() {
  const [tasks, setTasks] = useState<Task[]>(starters);
  const [input, setInput] = useState("");

  const assign = (taskId: number, quadrant: Quadrant | null) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, quadrant } : t)));
  };

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text, quadrant: null }]);
    setInput("");
  };

  const unassigned = tasks.filter((t) => t.quadrant === null);

  return (
    <div className="bg-white rounded-3xl border border-line/70 p-6 sm:p-8 h-full">
      <p className="text-sm font-semibold tracking-wide text-sage uppercase mb-1">Planning tool</p>
      <h3 className="font-serif text-2xl sm:text-3xl text-ink tracking-tight mb-2">Eisenhower Matrix</h3>
      <p className="text-ink-soft text-sm mb-6">Sort tasks by urgency and importance. Add your own, then assign each to a quadrant.</p>

      <div className="flex gap-2 mb-6">
        <label className="flex-1">
          <span className="sr-only">Add a task</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
            className="w-full rounded-lg border border-line bg-paper/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </label>
        <button
          type="button"
          onClick={addTask}
          className="px-4 py-2.5 rounded-lg bg-ink text-paper text-sm font-semibold hover:bg-accent-deep transition-colors"
        >
          Add
        </button>
      </div>

      {unassigned.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-paper-deep/50 border border-line/60">
          <p className="text-xs font-bold tracking-wide text-ink-muted uppercase mb-3">Unsorted tasks — pick a quadrant</p>
          <div className="flex flex-col gap-2">
            {unassigned.map((t) => (
              <div key={t.id} className="flex flex-col sm:flex-row sm:items-center gap-2 bg-white rounded-lg px-3 py-2 border border-line/50">
                <span className="text-sm text-ink flex-1">{t.text}</span>
                <div className="flex flex-wrap gap-1.5">
                  {quadrants.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => assign(t.id, q.id)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${q.bg} ${q.color} hover:opacity-80 transition-opacity`}
                    >
                      {q.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        {quadrants.map((q) => {
          const qTasks = tasks.filter((t) => t.quadrant === q.id);
          return (
            <div key={q.id} className={`rounded-xl ${q.bg} p-4 min-h-[140px]`}>
              <div className={`text-sm font-bold ${q.color}`}>{q.title}</div>
              <div className="text-xs text-ink-muted mb-3">{q.subtitle}</div>
              <ul className="space-y-1.5">
                {qTasks.map((t) => (
                  <li key={t.id} className="flex items-start justify-between gap-2 text-sm text-ink bg-white/70 rounded-md px-2.5 py-1.5">
                    <span>{t.text}</span>
                    <button
                      type="button"
                      onClick={() => assign(t.id, null)}
                      className="text-ink-muted hover:text-ink text-xs shrink-0"
                      aria-label={`Unsort ${t.text}`}
                      title="Move back"
                    >
                      ×
                    </button>
                  </li>
                ))}
                {qTasks.length === 0 && (
                  <li className="text-xs text-ink-muted/70 italic">No tasks yet</li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}