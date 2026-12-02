export function Footer({ onReset }: { onReset: () => void }) {
  return (
    <footer className="border-t border-line/60 bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center font-serif text-lg leading-none">C</span>
            <span className="font-serif text-2xl tracking-tight text-ink">Chronus</span>
          </div>
          <p className="text-ink-soft max-w-md leading-relaxed">
            An interactive learning platform for mastering time management, planning, productivity, and execution.
          </p>
          <p className="text-sm text-ink-muted mt-4">
            Built for students who want to do meaningful work, on time.
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-3">
          <a
            href="https://github.com/Science-wizard/Chronos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-ink-soft hover:text-ink transition-colors"
          >
            View on GitHub
          </a>
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-medium text-ink-muted hover:text-accent-deep transition-colors"
          >
            Reset my progress
          </button>
        </div>
      </div>
    </footer>
  );
}