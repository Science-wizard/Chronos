import { BarChart3, Clock, Target, BookOpen, CheckCircle2 } from "lucide-react";
import { modules, quizQuestions } from "../data/content";

interface Props {
  completedLessons: string[];
  totalLessons: number;
  quizScore: number | null;
  reflectionCount: number;
}

export function AnalyticsView({ completedLessons, totalLessons, quizScore, reflectionCount }: Props) {
  const pct = totalLessons ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
  const hasAny = completedLessons.length > 0 || quizScore !== null || reflectionCount > 0;
  const modulesDone = modules.filter((m) => m.lessons.every((l) => completedLessons.includes(l.id))).length;

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <p className="text-sm font-medium text-accent mb-2">ANALYTICS</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Your learning analytics</h1>
        <p className="mt-3 text-text-secondary max-w-2xl leading-relaxed">
          Insights derived from your local activity on this device. No fabricated data.
        </p>
      </header>

      {!hasAny ? (
        <div className="panel p-10 text-center">
          <div className="w-14 h-14 rounded-full bg-surface-elevated mx-auto mb-4 flex items-center justify-center text-text-muted">
            <BarChart3 size={24} />
          </div>
          <h2 className="font-semibold mb-2">No data yet</h2>
          <p className="text-sm text-text-secondary max-w-md mx-auto">
            Complete lessons, write reflections, or take the quiz to see analytics here.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Metric label="Completion" value={`${pct}%`} detail={`${completedLessons.length}/${totalLessons} lessons`} icon={Target} />
            <Metric label="Quiz" value={quizScore !== null ? `${quizScore}/${quizQuestions.length}` : "—"} detail={quizScore !== null ? "Last score saved" : "Not taken yet"} icon={BookOpen} />
            <Metric label="Reflections" value={`${reflectionCount}`} detail="Notes saved locally" icon={Clock} />
            <Metric label="Modules done" value={`${modulesDone}/${modules.length}`} detail="Fully completed" icon={CheckCircle2} />
          </div>

          <div className="panel p-6">
            <h2 className="font-semibold mb-5">Module progress</h2>
            <div className="space-y-5">
              {modules.map((m) => {
                const done = m.lessons.filter((l) => completedLessons.includes(l.id)).length;
                const mpct = Math.round((done / m.lessons.length) * 100);
                return (
                  <div key={m.id}>
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="text-text-primary font-medium">{m.number}. {m.title}</span>
                      <span className="text-text-muted">{done}/{m.lessons.length} · {mpct}%</span>
                    </div>
                    <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${mpct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Metric({ label, value, detail, icon: Icon }: { label: string; value: string; detail: string; icon: typeof Target }) {
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-text-secondary">{label}</span>
        <Icon size={16} className="text-accent" />
      </div>
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-xs text-text-muted mt-1">{detail}</div>
    </div>
  );
}
