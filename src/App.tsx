import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  Route,
  Briefcase,
  BarChart3,
  Menu,
  X,
  ArrowRight,
  Clock,
  CheckCircle2,
  Target,
  Flame,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { Logo } from "./components/Logo";
import { modules, principles, quizQuestions } from "./data/content";
import { useProgress } from "./hooks/useProgress";
import { ModuleCard } from "./components/ModuleCard";
import { PomodoroTimer } from "./components/PomodoroTimer";
import { EisenhowerMatrix } from "./components/EisenhowerMatrix";
import { Planner } from "./components/Planner";
import { Quiz } from "./components/Quiz";
import { SimulateView } from "./components/SimulateView";
import { WorkspaceView } from "./components/WorkspaceView";
import { AnalyticsView } from "./components/AnalyticsView";

type View = "overview" | "learn" | "practice" | "simulate" | "workspace" | "analytics";

const NAV: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "learn", label: "Learn", icon: BookOpen },
  { id: "practice", label: "Practice", icon: FlaskConical },
  { id: "simulate", label: "Simulate", icon: Route },
  { id: "workspace", label: "Workspace", icon: Briefcase },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

function viewFromHash(hash: string): View {
  const v = hash.replace("#", "") as View;
  return NAV.some((n) => n.id === v) ? v : "overview";
}

function StatCard({
  label,
  value,
  detail,
  icon: Icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon: typeof Clock;
}) {
  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-text-secondary">{label}</span>
        <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
          <Icon size={16} />
        </div>
      </div>
      <div className="text-2xl font-semibold tracking-tight text-text-primary">{value}</div>
      <div className="text-xs text-text-muted mt-1">{detail}</div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<View>(() => viewFromHash(window.location.hash));
  const [mobileNav, setMobileNav] = useState(false);
  const { completedLessons, quizScore, reflections, toggleLesson, setQuizScore, saveReflection, resetProgress } =
    useProgress();

  const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0);
  const progressPct = totalLessons ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
  const reflectionCount = Object.values(reflections).filter((r) => r.trim().length > 0).length;

  useEffect(() => {
    const onHash = () => setView(viewFromHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const next = `#${view}`;
    if (window.location.hash !== next) window.location.hash = next;
  }, [view]);

  // active module derived when needed via nextLesson/modules

  const nextLesson = (() => {
    for (const m of modules) {
      for (const l of m.lessons) {
        if (!completedLessons.includes(l.id)) return { module: m, lesson: l };
      }
    }
    return null;
  })();

  const navigate = (v: View) => {
    setView(v);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-bg focus:rounded-lg">
        Skip to content
      </a>

      <div className="md:hidden fixed top-0 inset-x-0 z-50 h-14 bg-bg/90 backdrop-blur-md border-b border-border flex items-center justify-between px-4">
        <button onClick={() => navigate("overview")} aria-label="Go to overview">
          <Logo size={28} />
        </button>
        <button
          type="button"
          className="p-2 -mr-2 text-text-secondary hover:text-text-primary"
          onClick={() => setMobileNav((v) => !v)}
          aria-label={mobileNav ? "Close menu" : "Open menu"}
          aria-expanded={mobileNav}
        >
          {mobileNav ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileNav && (
        <div className="md:hidden fixed inset-0 z-40 bg-bg/70 backdrop-blur-sm" onClick={() => setMobileNav(false)}>
          <div className="absolute top-14 inset-x-0 bg-bg-secondary border-b border-border p-4 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <nav className="flex flex-col gap-1">
              {NAV.map((n) => {
                const Icon = n.icon;
                const active = view === n.id;
                return (
                  <button
                    key={n.id}
                    onClick={() => navigate(n.id)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active ? "bg-accent-soft text-accent" : "text-text-secondary hover:text-text-primary hover:bg-surface"
                    }`}
                  >
                    <Icon size={18} />
                    {n.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      <aside className="hidden md:flex fixed top-0 left-0 bottom-0 w-[240px] bg-bg-secondary border-r border-border flex-col z-40">
        <div className="px-5 h-16 flex items-center border-b border-border-subtle">
          <button onClick={() => navigate("overview")} aria-label="Chronos overview">
            <Logo size={30} />
          </button>
        </div>
        <nav className="flex-1 p-3 space-y-1" aria-label="Primary">
          {NAV.map((n) => {
            const Icon = n.icon;
            const active = view === n.id;
            return (
              <button
                key={n.id}
                onClick={() => navigate(n.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative ${
                  active ? "bg-accent-soft text-accent" : "text-text-secondary hover:text-text-primary hover:bg-surface"
                }`}
              >
                {active && <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-accent" aria-hidden="true" />}
                <Icon size={18} />
                {n.label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border-subtle">
          <div className="text-xs text-text-muted mb-2">Overall progress</div>
          <div className="h-1.5 bg-surface-elevated rounded-full overflow-hidden">
            <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="mt-2 text-xs text-text-secondary">{completedLessons.length}/{totalLessons} lessons · {progressPct}%</div>
        </div>
      </aside>

      <main id="main" className="md:pl-[240px] pt-14 md:pt-0 min-h-screen">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {view === "overview" && (
            <div className="space-y-8 animate-fade-in">
              <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm font-medium text-accent mb-2">CHRONOS</p>
                  <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
                    Master your time. <span className="text-text-secondary">Engineer your execution.</span>
                  </h1>
                  <p className="mt-3 text-text-secondary max-w-2xl leading-relaxed">
                    Your personal engineering command centre for learning time management, planning, and execution.
                  </p>
                </div>
                {nextLesson ? (
                  <button
                    onClick={() => navigate("learn")}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-bg font-medium text-sm hover:bg-[#9B9CF8] transition-colors self-start"
                  >
                    Continue learning <ArrowRight size={16} />
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-success-soft text-success text-sm font-medium self-start">
                    <CheckCircle2 size={16} /> All lessons completed
                  </div>
                )}
              </header>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Progress" value={`${progressPct}%`} detail={`${completedLessons.length} of ${totalLessons} lessons`} icon={Target} />
                <StatCard label="Modules" value={`${modules.filter((m) => m.lessons.every((l) => completedLessons.includes(l.id))).length}/${modules.length}`} detail="Modules completed" icon={BookOpen} />
                <StatCard label="Reflections" value={`${reflectionCount}`} detail="Notes saved" icon={Flame} />
                <StatCard label="Quiz score" value={quizScore !== null ? `${quizScore}/${quizQuestions.length}` : "—"} detail={quizScore !== null ? "Last attempt saved" : "Not attempted yet"} icon={CheckCircle2} />
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 panel p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-lg font-semibold">Current focus</h2>
                      <p className="text-sm text-text-secondary">Pick up where you left off</p>
                    </div>
                    <button onClick={() => navigate("learn")} className="text-sm text-accent hover:text-[#A5A6FA] inline-flex items-center gap-1">
                      View modules <ChevronRight size={14} />
                    </button>
                  </div>
                  {nextLesson ? (
                    <div className="bg-bg-secondary border border-border-subtle rounded-xl p-5">
                      <div className="text-xs font-medium tracking-wide text-accent uppercase mb-2">Module {nextLesson.module.number} · {nextLesson.module.title}</div>
                      <h3 className="text-xl font-semibold mb-2">{nextLesson.lesson.title}</h3>
                      <p className="text-text-secondary text-sm leading-relaxed mb-4">{nextLesson.lesson.summary}</p>
                      <div className="flex items-center gap-4 text-xs text-text-muted">
                        <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {nextLesson.lesson.duration}</span>
                        <span className="inline-flex items-center gap-1.5"><Target size={14} /> {nextLesson.lesson.exercise.type}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-bg-secondary border border-border-subtle rounded-xl p-8 text-center">
                      <div className="w-12 h-12 rounded-full bg-success-soft text-success flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 size={24} />
                      </div>
                      <h3 className="font-semibold mb-1">You’ve completed the curriculum</h3>
                      <p className="text-sm text-text-secondary">Revisit modules or retake the quiz to reinforce your learning.</p>
                    </div>
                  )}
                </div>

                <div className="panel p-6">
                  <h2 className="text-lg font-semibold mb-5">Learning modules</h2>
                  <div className="space-y-3">
                    {modules.map((m) => {
                      const done = m.lessons.filter((l) => completedLessons.includes(l.id)).length;
                      const pct = Math.round((done / m.lessons.length) * 100);
                      return (
                        <button
                          key={m.id}
                          onClick={() => navigate("learn")}
                          className="w-full text-left p-3 rounded-lg hover:bg-bg-secondary transition-colors group"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors">{m.number}. {m.title}</span>
                            <span className="text-xs text-text-muted">{done}/{m.lessons.length}</span>
                          </div>
                          <div className="h-1 bg-surface-elevated rounded-full overflow-hidden">
                            <div className="h-full bg-accent/70 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {principles.map((p, i) => (
                  <div key={p.id} className="panel p-5">
                    <div className="text-xs text-text-muted mb-3">0{i + 1}</div>
                    <div className="text-2xl font-semibold text-accent tracking-tight">{p.stat}</div>
                    <div className="text-xs text-text-muted mb-3">{p.statLabel}</div>
                    <h3 className="font-medium mb-1">{p.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === "learn" && (
            <div className="space-y-8 animate-fade-in">
              <header>
                <p className="text-sm font-medium text-accent mb-2">LEARN</p>
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Interactive curriculum</h1>
                <p className="mt-3 text-text-secondary max-w-2xl leading-relaxed">
                  Four modules, twelve lessons. Study the concepts, complete exercises, and track real progress.
                </p>
              </header>
              <div className="space-y-4">
                {modules.map((m) => (
                  <ModuleCard
                    key={m.id}
                    module={m}
                    completedLessons={completedLessons}
                    onToggleLesson={toggleLesson}
                    reflections={reflections}
                    onSaveReflection={saveReflection}
                  />
                ))}
              </div>
            </div>
          )}

          {view === "practice" && (
            <div className="space-y-8 animate-fade-in">
              <header>
                <p className="text-sm font-medium text-accent mb-2">PRACTICE</p>
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Tools & knowledge check</h1>
                <p className="mt-3 text-text-secondary max-w-2xl leading-relaxed">
                  Apply the techniques with focus, prioritization, and planning tools. Then validate your understanding.
                </p>
              </header>
              <div className="grid xl:grid-cols-2 gap-6">
                <PomodoroTimer />
                <EisenhowerMatrix />
              </div>
              <Planner />
              <Quiz savedScore={quizScore} onSaveScore={setQuizScore} />
            </div>
          )}

          {view === "simulate" && <SimulateView />}
          {view === "workspace" && <WorkspaceView />}
          {view === "analytics" && (
            <AnalyticsView
              completedLessons={completedLessons}
              totalLessons={totalLessons}
              quizScore={quizScore}
              reflectionCount={reflectionCount}
            />
          )}

          <footer className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-text-muted">
            <div className="flex items-center gap-4">
              <Logo size={24} showWordmark={false} />
              <span>Chronos — Master your time. Engineer your execution.</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com/Science-wizard/Chronos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-text-primary transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>
                GitHub
              </a>
              <button onClick={resetProgress} className="inline-flex items-center gap-2 hover:text-error transition-colors">
                <RotateCcw size={14} /> Reset progress
              </button>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
