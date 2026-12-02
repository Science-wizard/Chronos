# Chronus

An interactive learning platform that teaches students the science of **time management, project planning, productivity, and execution** through practical lessons, hands-on exercises, and real-world engineering simulations.

## What’s inside

- **4 learning modules** — Foundations of Time, Prioritization & Planning, Deep Work & Execution, Project Planning & Execution
- **12 practical lessons** — each with key takeaways, an exercise, and a space for reflections
- **Interactive tools** — Pomodoro focus timer, Eisenhower Matrix prioritizer, and a weekly time-block planner
- **Knowledge check quiz** — 5-question quiz with explanations
- **Local progress tracking** — lesson completion, reflections, and quiz score saved in your browser

## Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## Getting started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build outputs to `docs/` for GitHub Pages deployment from the `main` branch.

## Project structure

```
src/
  components/   # UI components (modules, tools, quiz, layout)
  data/         # Curriculum content and quiz data
  hooks/        # Progress persistence hook
  App.tsx       # App composition
  index.css     # Theme and global styles
```