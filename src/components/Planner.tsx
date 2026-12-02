import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 8am - 8pm

interface Block {
  day: string;
  hour: number;
  label: string;
  type: "deep" | "shallow" | "rest" | "meeting";
}

const typeStyles: Record<Block["type"], { label: string; cls: string }> = {
  deep: { label: "Deep work", cls: "bg-accent/15 text-accent-deep border-accent/30" },
  shallow: { label: "Shallow", cls: "bg-gold-soft text-gold border-gold/30" },
  meeting: { label: "Meeting", cls: "bg-slate-soft text-slate border-slate/30" },
  rest: { label: "Rest", cls: "bg-sage-soft text-sage border-sage/30" },
};

const presets: Block[] = [
  { day: "Mon", hour: 9, label: "Deep work", type: "deep" },
  { day: "Mon", hour: 10, label: "Deep work", type: "deep" },
  { day: "Mon", hour: 14, label: "Email/admin", type: "shallow" },
  { day: "Tue", hour: 9, label: "Project", type: "deep" },
  { day: "Tue", hour: 10, label: "Project", type: "deep" },
  { day: "Wed", hour: 11, label: "Team sync", type: "meeting" },
  { day: "Wed", hour: 15, label: "Study", type: "deep" },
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

  const clear = () => setBlocks([]);

  return (
    <div className="bg-white rounded-3xl border border-line/70 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-sm font-semibold tracking-wide text-slate uppercase mb-1">Planning tool</p>
          <h3 className="font-serif text-2xl sm:text-3xl text-ink tracking-tight">Weekly Planner</h3>
          <p className="text-ink-soft text-sm mt-1">Click cells to block time. Build your ideal week at a glance.</p>
        </div>
        <button type="button" onClick={clear} className="text-sm font-semibold text-ink-muted hover:text-ink self-start">
          Clear all
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {(Object.keys(typeStyles) as Block["type"][]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedType(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              selectedType === t ? typeStyles[t].cls : "bg-paper-deep text-ink-muted border-transparent hover:text-ink"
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
            {DAYS.map((d) => (
              <div key={d} className="text-xs font-bold text-ink-muted text-center py-2">{d}</div>
            ))}
          </div>
          {HOURS.map((h) => (
            <div key={h} className="grid grid-cols-[52px_repeat(7,1fr)] gap-1 mb-1">
              <div className="text-[11px] text-ink-muted pr-2 flex items-center justify-end">{fmtHour(h)}</div>
              {DAYS.map((d) => {
                const b = blockAt(d, h);
                return (
                  <button
                    key={d + h}
                    type="button"
                    onClick={() => toggle(d, h)}
                    className={`h-9 rounded-md border text-[11px] font-medium transition-colors ${
                      b ? typeStyles[b.type].cls : "bg-paper/50 border-line/40 hover:border-line hover:bg-paper-deep/60"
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