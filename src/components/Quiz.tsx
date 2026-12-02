import { useState } from "react";
import { CheckCircle2, Circle, RotateCcw, Brain } from "lucide-react";
import { quizQuestions } from "../data/content";

interface QuizProps {
  savedScore: number | null;
  onSaveScore: (score: number) => void;
}

export function Quiz({ savedScore, onSaveScore }: QuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = quizQuestions.filter((q) => answers[q.id] === q.correct).length;
  const allAnswered = quizQuestions.every((q) => answers[q.id] !== undefined);

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    onSaveScore(score);
  };

  const reset = () => { setAnswers({}); setSubmitted(false); };

  return (
    <section className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center"><Brain size={18} /></div>
          <div>
            <p className="text-xs font-medium tracking-wide text-text-muted uppercase">Knowledge check</p>
            <h3 className="text-lg font-semibold">Test your understanding</h3>
          </div>
        </div>
        {savedScore !== null && !submitted && (
          <span className="text-xs text-text-muted">Last score: <span className="text-text-primary font-medium">{savedScore}/{quizQuestions.length}</span></span>
        )}
      </div>

      <div className="space-y-4">
        {quizQuestions.map((q, qi) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.correct;
          return (
            <div key={q.id} className="panel p-5 sm:p-6">
              <p className="text-[11px] font-semibold tracking-widest text-text-muted mb-2">QUESTION {qi + 1}</p>
              <h4 className="text-base font-medium text-text-primary mb-4">{q.question}</h4>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const chosen = selected === oi;
                  let cls = "border-border hover:border-accent/40 hover:bg-surface-hover text-text-secondary";
                  if (submitted) {
                    if (oi === q.correct) cls = "border-success/30 bg-success-soft/40 text-text-primary";
                    else if (chosen) cls = "border-error/30 bg-error-soft/30 text-text-primary";
                    else cls = "border-border-subtle opacity-50 text-text-muted";
                  } else if (chosen) {
                    cls = "border-accent/40 bg-accent-soft/30 text-text-primary";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center gap-3 ${cls}`}
                    >
                      <span className="shrink-0 text-text-muted">
                        {submitted && oi === q.correct ? <CheckCircle2 size={18} className="text-success" /> : chosen ? <CheckCircle2 size={18} className={submitted ? "text-error" : "text-accent"} /> : <Circle size={18} />}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className={`mt-4 text-sm leading-relaxed ${isCorrect ? "text-success" : "text-text-secondary"}`}>
                  <span className="font-medium">{isCorrect ? "Correct." : "Not quite."}</span> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="px-5 py-2.5 rounded-lg font-medium text-sm bg-accent text-bg hover:bg-[#9B9CF8] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Check answers
          </button>
        ) : (
          <>
            <div className="px-4 py-2.5 rounded-lg bg-surface border border-border text-sm font-medium">
              Score: {score}/{quizQuestions.length}
            </div>
            <button type="button" onClick={reset} className="px-4 py-2.5 rounded-lg font-medium text-sm border border-border text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors inline-flex items-center gap-2">
              <RotateCcw size={14} /> Try again
            </button>
          </>
        )}
        {!submitted && !allAnswered && <span className="text-sm text-text-muted">Answer all questions to check your score.</span>}
      </div>
    </section>
  );
}