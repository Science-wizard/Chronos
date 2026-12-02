import { modules } from "./data/content";
import { useProgress } from "./hooks/useProgress";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Principles } from "./components/Principles";
import { Modules } from "./components/Modules";
import { PomodoroTimer } from "./components/PomodoroTimer";
import { EisenhowerMatrix } from "./components/EisenhowerMatrix";
import { Planner } from "./components/Planner";
import { Quiz } from "./components/Quiz";
import { Footer } from "./components/Footer";

export default function App() {
  const { completedLessons, quizScore, reflections, toggleLesson, setQuizScore, saveReflection, resetProgress } = useProgress();
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <main>
        <Hero completed={completedLessons.length} total={totalLessons} />
        <Principles />
        <Modules
          completedLessons={completedLessons}
          onToggleLesson={toggleLesson}
          reflections={reflections}
          onSaveReflection={saveReflection}
        />

        <section id="tools" className="py-20 sm:py-28 bg-white border-y border-line/60">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl mb-14">
              <p className="text-sm font-semibold tracking-wide text-gold uppercase mb-4">Interactive tools</p>
              <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-ink text-balance">
                Practice the <span className="italic">techniques</span>
              </h2>
              <p className="mt-5 text-lg text-ink-soft leading-relaxed">
                Theory sticks when you use it. Try these built-in tools to plan your week,
                prioritize tasks, and run a focused work session.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              <PomodoroTimer />
              <EisenhowerMatrix />
            </div>
            <Planner />
          </div>
        </section>

        <Quiz savedScore={quizScore} onSaveScore={setQuizScore} />
      </main>
      <Footer onReset={resetProgress} />
    </div>
  );
}