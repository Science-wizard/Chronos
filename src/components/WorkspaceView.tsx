import { useEffect, useState } from "react";
import { Briefcase, Plus, Trash2, CheckCircle2 } from "lucide-react";

type Task = { id: string; title: string; done: boolean; milestone: string };

const KEY = "chronos-workspace-v1";

function load(): Task[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Task[];
  } catch { return []; }
}

export function WorkspaceView() {
  const [tasks, setTasks] = useState<Task[]>(load);
  const [title, setTitle] = useState("");
  const [milestone, setMilestone] = useState("Milestone 1");

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  }, [tasks]);

  const add = () => {
    const t = title.trim();
    if (!t) return;
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title: t, done: false, milestone: milestone.trim() || "Milestone 1" }]);
    setTitle("");
  };

  const toggle = (id: string) => setTasks((prev) => prev.map((x) => x.id === id ? { ...x, done: !x.done } : x));
  const remove = (id: string) => setTasks((prev) => prev.filter((x) => x.id !== id));

  const milestones = Array.from(new Set(tasks.map((t) => t.milestone)));

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <p className="text-sm font-medium text-accent mb-2">WORKSPACE</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Project workspace</h1>
        <p className="mt-3 text-text-secondary max-w-2xl leading-relaxed">
          A practical planning space for your own work. Tasks and milestones are stored locally in this browser.
        </p>
      </header>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="panel p-6">
          <h2 className="font-semibold mb-4">Tasks</h2>
          {tasks.length === 0 ? (
            <div className="py-12 text-center text-text-muted">
              <div className="w-12 h-12 rounded-full bg-surface-elevated mx-auto mb-3 flex items-center justify-center"><Briefcase size={20} /></div>
              <p className="text-sm">No tasks yet. Add your first task to start planning.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {(milestones.length ? milestones : ["Milestone 1"]).map((m) => {
                const list = tasks.filter((t) => t.milestone === m);
                if (list.length === 0) return null;
                return (
                  <div key={m}>
                    <h3 className="text-xs font-medium tracking-wide text-text-secondary uppercase mb-3">{m}</h3>
                    <ul className="space-y-2">
                      {list.map((t) => (
                        <li key={t.id} className="flex items-center gap-3 p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                          <button
                            onClick={() => toggle(t.id)}
                            className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                              t.done ? "bg-success border-success text-bg" : "border-text-muted hover:border-accent"
                            }`}
                            aria-label={t.done ? "Mark as not done" : "Mark as done"}
                          >
                            {t.done && <CheckCircle2 size={14} />}
                          </button>
                          <span className={`flex-1 text-sm ${t.done ? "line-through text-text-muted" : "text-text-primary"}`}>{t.title}</span>
                          <button onClick={() => remove(t.id)} className="p-1.5 text-text-muted hover:text-error transition-colors" aria-label="Remove task">
                            <Trash2 size={15} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="panel p-6 h-fit">
          <h2 className="font-semibold mb-4">Add task</h2>
          <label className="block text-xs text-text-secondary mb-2">Task title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="e.g., Draft project brief"
            className="w-full px-3 py-2.5 rounded-lg bg-bg-secondary border border-border text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none mb-4"
          />
          <label className="block text-xs text-text-secondary mb-2">Milestone</label>
          <input
            value={milestone}
            onChange={(e) => setMilestone(e.target.value)}
            placeholder="Milestone 1"
            className="w-full px-3 py-2.5 rounded-lg bg-bg-secondary border border-border text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none mb-4"
          />
          <button onClick={add} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-bg font-medium text-sm hover:bg-[#9B9CF8] transition-colors">
            <Plus size={16} /> Add task
          </button>
          <p className="text-xs text-text-muted mt-4">This workspace stores data locally in your browser (no account, no fake collaboration).</p>
        </div>
      </div>
    </div>
  );
}