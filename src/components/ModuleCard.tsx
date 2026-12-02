import { useState } from "react";
import { Check, ChevronDown, Clock, Compass, Layers, Rocket, BookOpen } from "lucide-react";
import type { Module } from "../data/content";

const iconMap = { clock: Clock, compass: Compass, layers: Layers, rocket: Rocket };

interface ModuleCardProps {
  module: Module;
  completedLessons: string[];
  onToggleLesson: (id: string) => void;
  reflections: Record<string, string>;
  onSaveReflection: (lessonId: string, text: string) => void;
}

export function ModuleCard({ module, completedLessons, onToggleLesson, reflections, onSaveReflection }: ModuleCardProps) {
  const [open, setOpen] = useState(false);
  const [activeLesson, setActiveLesson] = useState(module.lessons[0]?.id ?? "");
  const Icon = iconMap[module.icon];
  const doneCount = module.lessons.filter((l) => completedLessons.includes(l.id)).length;
  const allDone = doneCount === module.lessons.length;
  const lesson = module.lessons.find((l) => l.id === activeLesson) ?? module.lessons[0];

  return (
    <article className="panel overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-surface-hover/40 transition-colors"
        aria-expanded={open}
      >
        <div className="shrink-0 w-11 h-11 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
          <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-[11px] font-semibold tracking-widest text-text-muted">MODULE {module.number}</span>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-surface-elevated text-text-secondary border border-border-subtle">
              {doneCount}/{module.lessons.length} done
            </span>
            {allDone && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-success-soft text-success inline-flex items-center gap-1">
                <Check size={12} /> Complete
              </span>
            )}
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-text-primary tracking-tight">{module.title}</h3>
          <p className="text-sm text-text-secondary mt-0.5">{module.tagline}</p>
        </div>
        <div className="shrink-0 self-start sm:self-center text-sm text-text-secondary flex items-center gap-2">
          {open ? "Close" : "Open"}
          <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </div>
      </button>

      {open && (
        <div className="border-t border-border p-5 sm:p-6 animate-fade-in">
          <p className="text-sm text-text-secondary leading-relaxed max-w-3xl mb-6">{module.description}</p>

          <div className="grid lg:grid-cols-[260px_1fr] gap-5">
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
              {module.lessons.map((l, idx) => {
                const done = completedLessons.includes(l.id);
                const active = l.id === activeLesson;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setActiveLesson(l.id)}
                    className={`shrink-0 lg:shrink text-left px-3 py-3 rounded-lg border transition-colors min-w-[210px] lg:min-w-0 ${
                      active ? "bg-accent-soft/40 border-accent/30" : "border-transparent hover:bg-bg-secondary"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-semibold shrink-0 ${
                        done ? "bg-success text-bg" : "bg-surface-elevated text-text-muted border border-border-subtle"
                      }`}>
                        {done ? <Check size={14} /> : idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className={`text-sm font-medium truncate ${active ? "text-text-primary" : "text-text-secondary"}`}>{l.title}</div>
                        <div className="text-xs text-text-muted flex items-center gap-1 mt-0.5"><Clock size={12} />{l.duration}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {lesson && (
              <div className="bg-bg-secondary rounded-xl p-5 sm:p-6 border border-border-subtle">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest text-accent mb-2 inline-flex items-center gap-1.5"><BookOpen size={13} /> LESSON</p>
                    <h4 className="text-xl sm:text-2xl font-semibold text-text-primary tracking-tight">{lesson.title}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleLesson(lesson.id)}
                    className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      completedLessons.includes(lesson.id)
                        ? "bg-success-soft text-success border border-success/20"
                        : "bg-surface border border-border text-text-secondary hover:text-text-primary hover:bg-surface-hover"
                    }`}
                  >
                    <Check size={15} />
                    {completedLessons.includes(lesson.id) ? "Completed" : "Mark complete"}
                  </button>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed mb-6">{lesson.summary}</p>

                <div className="mb-6">
                  <h5 className="text-xs font-semibold tracking-wide text-text-muted uppercase mb-3">Key takeaways</h5>
                  <ul className="space-y-2.5">
                    {lesson.keyPoints.map((point) => (
                      <li key={point} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
                        <span className="mt-2 w-1 h-1 rounded-full shrink-0 bg-accent" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg bg-surface p-4 border border-border">
                  <h5 className="text-xs font-semibold tracking-wide text-accent uppercase mb-2">
                    {lesson.exercise.type === "reflection" ? "Reflection" : "Exercise"}
                  </h5>
                  <p className="text-sm text-text-secondary leading-relaxed mb-3">{lesson.exercise.prompt}</p>
                  <label className="block">
                    <span className="sr-only">Your notes for {lesson.title}</span>
                    <textarea
                      value={reflections[lesson.id] ?? ""}
                      onChange={(e) => onSaveReflection(lesson.id, e.target.value)}
                      placeholder="Write your thoughts here... (saved automatically)"
                      className="w-full min-h-[96px] rounded-lg border border-border bg-bg-secondary px-3.5 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent resize-y"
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