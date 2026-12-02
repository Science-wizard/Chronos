import { useState } from "react";
import type { Module } from "../data/content";
import { CheckIcon, ClockIcon, CompassIcon, LayersIcon, RocketIcon } from "./Icons";

const iconMap = {
  clock: ClockIcon,
  compass: CompassIcon,
  layers: LayersIcon,
  rocket: RocketIcon,
};

const colorMap = {
  accent: {
    bg: "bg-accent-soft/60",
    text: "text-accent-deep",
    border: "border-accent/20",
    badge: "bg-accent/10 text-accent-deep",
    solid: "bg-accent",
  },
  sage: {
    bg: "bg-sage-soft/60",
    text: "text-sage",
    border: "border-sage/20",
    badge: "bg-sage/10 text-sage",
    solid: "bg-sage",
  },
  gold: {
    bg: "bg-gold-soft/60",
    text: "text-gold",
    border: "border-gold/20",
    badge: "bg-gold/10 text-gold",
    solid: "bg-gold",
  },
  slate: {
    bg: "bg-slate-soft/60",
    text: "text-slate",
    border: "border-slate/20",
    badge: "bg-slate/10 text-slate",
    solid: "bg-slate",
  },
};

interface ModuleCardProps {
  module: Module;
  completedLessons: string[];
  onToggleLesson: (id: string) => void;
  reflections: Record<string, string>;
  onSaveReflection: (lessonId: string, text: string) => void;
}

export function ModuleCard({
  module,
  completedLessons,
  onToggleLesson,
  reflections,
  onSaveReflection,
}: ModuleCardProps) {
  const [open, setOpen] = useState(false);
  const [activeLesson, setActiveLesson] = useState(module.lessons[0]?.id ?? "");
  const Icon = iconMap[module.icon];
  const c = colorMap[module.color];
  const doneCount = module.lessons.filter((l) => completedLessons.includes(l.id)).length;
  const allDone = doneCount === module.lessons.length;
  const lesson = module.lessons.find((l) => l.id === activeLesson) ?? module.lessons[0];

  return (
    <article className={`rounded-3xl border ${c.border} bg-white overflow-hidden`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 hover:bg-paper/50 transition-colors"
        aria-expanded={open}
      >
        <div className={`shrink-0 w-14 h-14 rounded-2xl ${c.bg} ${c.text} flex items-center justify-center`}>
          <Icon className="w-7 h-7" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-1.5">
            <span className={`text-xs font-bold tracking-widest ${c.text}`}>MODULE {module.number}</span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.badge}`}>
              {doneCount}/{module.lessons.length} done
            </span>
            {allDone && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sage/10 text-sage flex items-center gap-1">
                <CheckIcon className="w-3.5 h-3.5" /> Complete
              </span>
            )}
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-ink tracking-tight">{module.title}</h3>
          <p className="text-ink-soft mt-1">{module.tagline}</p>
        </div>
        <div className={`shrink-0 self-start sm:self-center text-sm font-semibold ${c.text} flex items-center gap-2`}>
          {open ? "Close" : "Open module"}
          <svg className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="border-t border-line/60 p-6 sm:p-8 animate-fade-in">
          <p className="text-ink-soft leading-relaxed max-w-3xl mb-8">{module.description}</p>

          <div className="grid lg:grid-cols-[280px_1fr] gap-6">
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {module.lessons.map((l, idx) => {
                const done = completedLessons.includes(l.id);
                const active = l.id === activeLesson;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setActiveLesson(l.id)}
                    className={`shrink-0 lg:shrink text-left px-4 py-3 rounded-xl border transition-colors min-w-[220px] lg:min-w-0 ${
                      active ? `${c.bg} ${c.border}` : "border-transparent hover:bg-paper-deep/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        done ? `${c.solid} text-white` : "bg-paper-deep text-ink-muted"
                      }`}>
                        {done ? <CheckIcon className="w-4 h-4" /> : idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className={`font-medium truncate ${active ? "text-ink" : "text-ink-soft"}`}>{l.title}</div>
                        <div className="text-xs text-ink-muted">{l.duration}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {lesson && (
              <div className="bg-paper/70 rounded-2xl p-6 sm:p-7 border border-line/50">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <p className={`text-xs font-bold tracking-widest ${c.text} mb-2`}>LESSON</p>
                    <h4 className="font-serif text-2xl sm:text-3xl text-ink tracking-tight">{lesson.title}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleLesson(lesson.id)}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      completedLessons.includes(lesson.id)
                        ? `${c.solid} text-white`
                        : "bg-white border border-line text-ink-soft hover:text-ink"
                    }`}
                  >
                    <CheckIcon className="w-4 h-4" />
                    {completedLessons.includes(lesson.id) ? "Completed" : "Mark complete"}
                  </button>
                </div>

                <p className="text-ink-soft leading-relaxed mb-6">{lesson.summary}</p>

                <div className="mb-6">
                  <h5 className="text-sm font-bold tracking-wide text-ink uppercase mb-3">Key takeaways</h5>
                  <ul className="space-y-2.5">
                    {lesson.keyPoints.map((point) => (
                      <li key={point} className="flex gap-3 text-ink-soft leading-relaxed">
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${c.solid}`} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`rounded-xl ${c.bg} p-5 border ${c.border}`}>
                  <h5 className={`text-sm font-bold tracking-wide ${c.text} uppercase mb-2`}>
                    {lesson.exercise.type === "reflection" ? "Reflection" : "Exercise"}
                  </h5>
                  <p className="text-ink leading-relaxed mb-3">{lesson.exercise.prompt}</p>
                  <label className="block">
                    <span className="sr-only">Your notes for {lesson.title}</span>
                    <textarea
                      value={reflections[lesson.id] ?? ""}
                      onChange={(e) => onSaveReflection(lesson.id, e.target.value)}
                      placeholder="Write your thoughts here... (saved automatically)"
                      className="w-full min-h-[100px] rounded-lg border border-line/80 bg-white/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-accent/30 resize-y"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}