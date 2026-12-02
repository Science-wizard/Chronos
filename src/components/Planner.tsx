import { useState } from "react";
import { Calendar, X } from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = Array.from({ length: 13 }, (_, i) => i + 8);
interface Block { day: string; hour: number; label: string; type: "deep" | "shallow" | "rest" | "meeting"; }

const typeStyles: Record<Block["type"], { label: string; cls: string }> = {
  deep: { label: "Deep work", cls: "bg-accent-soft text-accent border-accent/20" },
  shallow: { label: "Shallow", cls: "bg-warning-soft text-warning border-warning/20" },
  meeting: { label: "Meeting", cls: "bg-surface-elevated text-text-secondary border-border" },
  rest: { label: "Rest", cls: "bg-success-soft text-success border-success/20" },
};

const presets: Block[] = [
  { day: "Mon", hour: 9, label: "Deep work", type: "deep" },
  { day: "Mon", hour: 10, label: "Deep work", type: "deep" },
  { day: "Tue", hour: 9, label: "Project", type: "deep" },
  { day: "Wed", hour: 11, label: "Team sync", type: "meeting" },
  { day: "Thu", hour: 13, label: "Break", type: "rest" },
  { day: "Fri", hour: 10, label: "Review", type: "shallow" },
];

function fmtHour(h: number) {
  const ampm = h >= 12 ? "p" : "a";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${ampm}`;
}

export function Planner() {
  const [blocks, setBlocks] = useState<Block[]>(presets);
  const [selectedType, setSelectedType] = useState<Block["type"]>("deep");

  const toggle = (day: string, hour: number) => {
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.day === day && b.hour === hour);
      if (idx >= 0) return prev.filter((_, i) => i !== idx);
      return [...prev, { day, hour, label: typeStyles[selectedType].label, type: selectedType }];
    });
  };
  const blockAt = (day: string, hour: number) => blocks.find((b) => b.day === day && b.hour === hour);

  return (
    <div className="panel p-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center"><Calendar size={18} /></div>
          <div>
            <p className="text-xs font-medium tracking-wide text-text-muted uppercase">Planning tool</p>
            <h3 className="text-lg font-semibold">Weekly Planner</h3>
          </div>
        </div>
        <button type="button" onClick={() => setBlocks([])} className="text-sm text-text-muted hover:text-text-primary inline-flex items-center gap-1.5 self-start">
          <X size={14} /> Clear all
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {(Object.keys(typeStyles) as Block["type"][]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedType(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              selectedType === t ? typeStyles[t].cls : "bg-bg-secondary text-text-muted border-transparent hover:text-text-primary"
            }`}
          >
            {typeStyles[t].label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto -mx-2 px-2">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-[52px_repeat(7,1fr)] gap-1 mb-1">
            <div />
            {DAYS.map((d) => <div key={d} className="text-xs font-medium text-text-muted text-center py-2">{d}</div>)}
          </div>
          {HOURS.map((h) => (
            <div key={h} className="grid grid-cols-[52px_repeat(7,1fr)] gap-1 mb-1">
              <div className="text-[11px] text-text-muted pr-2 flex items-center justify-end">{fmtHour(h)}</div>
              {DAYS.map((d) => {
                const b = blockAt(d, h);
                return (
                  <button
                    key={d + h}
                    type="button"
                    onClick={() => toggle(d, h)}
                    className={`h-9 rounded-md border text-[11px] font-medium transition-colors ${
                      b ? typeStyles[b.type].cls : "bg-bg-secondary/50 border-border-subtle hover:border-border hover:bg-surface"
                    }`}
                    aria-label={`${d} ${fmtHour(h)}${b ? `: ${b.label}` : ": empty"}`}
                    title={`${d} ${fmtHour(h)}`}
                  >
                    {b ? b.label : ""}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}