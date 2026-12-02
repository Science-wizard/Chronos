import { modules } from "../data/content";
import { ModuleCard } from "./ModuleCard";

interface ModulesProps {
  completedLessons: string[];
  onToggleLesson: (id: string) => void;
  reflections: Record<string, string>;
  onSaveReflection: (lessonId: string, text: string) => void;
}

export function Modules({ completedLessons, onToggleLesson, reflections, onSaveReflection }: ModulesProps) {
  return (
    <section id="modules" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold tracking-wide text-accent-deep uppercase mb-4">Curriculum</p>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-ink text-balance">
            Learn by doing, <span className="italic">not just reading</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Four modules take you from understanding your time to delivering real projects.
            Each lesson includes key concepts and a hands-on exercise.
          </p>
        </div>

        <div className="space-y-6">
          {modules.map((m) => (
            <ModuleCard
              key={m.id}
              module={m}
              completedLessons={completedLessons}
              onToggleLesson={onToggleLesson}
              reflections={reflections}
              onSaveReflection={onSaveReflection}
            />
          ))}
        </div>
      </div>
    </section>
  );
}