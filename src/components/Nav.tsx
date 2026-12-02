import { useState } from "react";
import { MenuIcon, XIcon } from "./Icons";

const links = [
  { href: "#principles", label: "Principles" },
  { href: "#modules", label: "Modules" },
  { href: "#tools", label: "Tools" },
  { href: "#quiz", label: "Quiz" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-paper/85 backdrop-blur-md border-b border-line/60">
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group" aria-label="Chronus home">
          <span className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center font-serif text-lg leading-none group-hover:bg-accent-deep transition-colors">C</span>
          <span className="font-serif text-2xl tracking-tight text-ink">Chronus</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink-soft hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#modules" className="text-sm font-semibold bg-ink text-paper px-4 py-2 rounded-full hover:bg-accent-deep transition-colors">
            Start learning
          </a>
        </div>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-ink-soft hover:text-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <XIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line/60 bg-paper px-5 py-4 flex flex-col gap-1 animate-fade-in">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-base font-medium text-ink-soft hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#modules"
            onClick={() => setOpen(false)}
            className="mt-2 text-center text-sm font-semibold bg-ink text-paper px-4 py-3 rounded-full"
          >
            Start learning
          </a>
        </div>
      )}
    </header>
  );
}