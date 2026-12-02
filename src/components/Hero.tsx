import { ArrowRightIcon } from "./Icons";

interface HeroProps {
  completed: number;
  total: number;
}

export function Hero({ completed, total }: HeroProps) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden grain">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div className="absolute top-20 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sage/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="animate-fade-up inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent-deep uppercase mb-6">
            <span className="w-8 h-px bg-accent-deep" aria-hidden="true" />
            The science of getting things done
          </p>
          <h1 className="animate-fade-up stagger-1 font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-tight text-ink text-balance">
            Master your time.{" "}
            <span className="italic text-accent-deep">Build your future.</span>
          </h1>
          <p className="animate-fade-up stagger-2 mt-7 text-lg sm:text-xl leading-relaxed text-ink-soft max-w-2xl">
            An interactive learning platform that teaches students the science of
            time management, project planning, productivity, and execution — through
            practical lessons, hands-on exercises, and real-world simulations.
          </p>

          <div className="animate-fade-up stagger-3 mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#modules"
              className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-3.5 rounded-full font-semibold hover:bg-accent-deep transition-colors"
            >
              Explore modules
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a
              href="#tools"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-ink border border-line hover:border-ink/30 hover:bg-white transition-colors"
            >
              Try the tools
            </a>
          </div>
        </div>

        <div className="animate-fade-up stagger-4 mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {[
            { value: "4", label: "Learning modules" },
            { value: "12", label: "Practical lessons" },
            { value: "3", label: "Interactive tools" },
            { value: `${pct}%`, label: "Your progress" },
          ].map((s) => (
            <div key={s.label} className="bg-white/70 backdrop-blur-sm border border-line/70 rounded-2xl p-5 sm:p-6">
              <div className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">{s.value}</div>
              <div className="mt-1 text-sm text-ink-muted">{s.label}</div>
            </div>
          ))}
        </div>

        {completed > 0 && (
          <div className="animate-fade-in mt-6 max-w-md">
            <div className="flex justify-between text-xs text-ink-muted mb-2">
              <span>{completed} of {total} lessons completed</span>
              <span>{pct}%</span>
            </div>
            <div className="h-2 bg-paper-deep rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}