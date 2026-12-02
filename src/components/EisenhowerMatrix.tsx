import { useState } from "react";
import { Plus, X, LayoutGrid } from "lucide-react";

type Quadrant = "do" | "schedule" | "delegate" | "eliminate";
interface Task { id: number; text: string; quadrant: Quadrant | null; }

const quadrants: { id: Quadrant; title: string; subtitle: string; tone: string }[] = [
  { id: "do", title: "Do", subtitle: "Urgent & Important", tone: "text-error bg-error-soft/40 border-error/20" },
  { id: "schedule", title: "Schedule", subtitle: "Important, Not Urgent", tone: "text-accent bg-accent-soft/40 border-accent/20" },
  { id: "delegate", title: "Delegate", subtitle: "Urgent, Not Important", tone: "text-warning bg-warning-soft/40 border-warning/20" },
  { id: "eliminate", title: "Eliminate", subtitle: "Neither", tone: "text-text-secondary bg-surface-elevated border-border" },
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
    <div className="panel p-6 h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center"><LayoutGrid size={18} /></div>
        <div>
          <p className="text-xs font-medium tracking-wide text-text-muted uppercase">Planning tool</p>
          <h3 className="text-lg font-semibold">Eisenhower Matrix</h3>
        </div>
      </div>

      <div className="flex gap-2 mb-5">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a task..."
          className="flex-1 rounded-lg border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
          aria-label="Add a task"
        />
        <button type="button" onClick={addTask} className="px-3.5 py-2.5 rounded-lg bg-accent text-bg text-sm font-medium hover:bg-[#9B9CF8] transition-colors inline-flex items-center gap-1.5">
          <Plus size={15} /> Add
        </button>
      </div>

      {unassigned.length > 0 && (
        <div className="mb-5 p-4 rounded-xl bg-bg-secondary border border-border-subtle">
          <p className="text-[11px] font-semibold tracking-wide text-text-muted uppercase mb-3">Unsorted tasks</p>
          <div className="flex flex-col gap-2">
            {unassigned.map((t) => (
              <div key={t.id} className="flex flex-col sm:flex-row sm:items-center gap-2 bg-surface rounded-lg px-3 py-2 border border-border">
                <span className="text-sm text-text-primary flex-1">{t.text}</span>
                <div className="flex flex-wrap gap-1.5">
                  {quadrants.map((q) => (
                    <button key={q.id} type="button" onClick={() => assign(t.id, q.id)} className={`text-[11px] font-medium px-2 py-1 rounded-md border ${q.tone} hover:opacity-90 transition-opacity`}>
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
            <div key={q.id} className={`rounded-xl border p-4 min-h-[130px] ${q.tone.split(" ").slice(1).join(" ")}`}>
              <div className={`text-sm font-semibold ${q.tone.split(" ")[0]}`}>{q.title}</div>
              <div className="text-xs text-text-muted mb-3">{q.subtitle}</div>
              <ul className="space-y-1.5">
                {qTasks.map((t) => (
                  <li key={t.id} className="flex items-start justify-between gap-2 text-sm text-text-primary bg-bg/40 rounded-md px-2.5 py-1.5 border border-border-subtle">
                    <span>{t.text}</span>
                    <button type="button" onClick={() => assign(t.id, null)} className="text-text-muted hover:text-text-primary shrink-0" aria-label={`Unsort ${t.text}`}>
                      <X size={14} />
                    </button>
                  </li>
                ))}
                {qTasks.length === 0 && <li className="text-xs text-text-muted/70 italic">No tasks yet</li>}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}