import { principles } from "../data/content";

export function Principles() {
  return (
    <section id="principles" className="py-20 sm:py-28 bg-white border-y border-line/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-sage uppercase mb-4">Why it matters</p>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-ink text-balance">
            Time management is a <span className="italic">learnable</span> skill
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            It's not about squeezing more into your day. It's about making deliberate
            choices so your effort goes toward what actually matters.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 sm:gap-8">
          {principles.map((p, i) => (
            <article
              key={p.id}
              className="relative p-7 sm:p-8 rounded-2xl bg-paper border border-line/70 hover:border-accent/30 transition-colors"
            >
              <div className="text-xs font-bold tracking-widest text-ink-muted mb-5">0{i + 1}</div>
              <div className="font-serif text-4xl sm:text-5xl text-accent-deep tracking-tight">{p.stat}</div>
              <div className="text-sm text-ink-muted mt-1 mb-4">{p.statLabel}</div>
              <h3 className="text-xl font-semibold text-ink mb-2">{p.title}</h3>
              <p className="text-ink-soft leading-relaxed">{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}