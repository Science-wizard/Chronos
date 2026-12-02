import { useState } from "react";
import { quizQuestions } from "../data/content";
import { CheckIcon } from "./Icons";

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

  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section id="quiz" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold tracking-wide text-accent-deep uppercase mb-4">Knowledge check</p>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-ink text-balance">
            Test what you've <span className="italic">learned</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Five quick questions covering the core concepts. No pressure — it's a learning tool, not a grade.
          </p>
          {savedScore !== null && !submitted && (
            <p className="mt-3 text-sm text-ink-muted">
              Your last score: <span className="font-semibold text-ink">{savedScore}/{quizQuestions.length}</span>
            </p>
          )}
        </div>

        <div className="space-y-6">
          {quizQuestions.map((q, qi) => {
            const selected = answers[q.id];
            const isCorrect = selected === q.correct;
            return (
              <div key={q.id} className="bg-white rounded-2xl border border-line/70 p-6 sm:p-7">
                <p className="text-xs font-bold tracking-widest text-ink-muted mb-2">QUESTION {qi + 1}</p>
                <h3 className="text-lg font-semibold text-ink mb-4">{q.question}</h3>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const chosen = selected === oi;
                    let style = "border-line/70 hover:border-ink/25 hover:bg-paper/60";
                    if (submitted) {
                      if (oi === q.correct) style = "border-sage bg-sage-soft/50 text-ink";
                      else if (chosen) style = "border-accent/40 bg-accent-soft/40 text-ink";
                      else style = "border-line/50 opacity-60";
                    } else if (chosen) {
                      style = "border-accent bg-accent-soft/30 text-ink";
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-base transition-colors flex items-center gap-3 ${style}`}
                      >
                        <span className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${
                          chosen ? "border-current" : "border-line"
                        }`}>
                          {submitted && oi === q.correct ? <CheckIcon className="w-4 h-4" /> : String.fromCharCode(65 + oi)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className={`mt-4 text-sm leading-relaxed ${isCorrect ? "text-sage" : "text-ink-soft"}`}>
                    <span className="font-semibold">{isCorrect ? "Correct." : "Not quite."}</span> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!allAnswered}
              className="px-7 py-3.5 rounded-full font-semibold bg-ink text-paper hover:bg-accent-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Check answers
            </button>
          ) : (
            <>
              <div className="px-6 py-3 rounded-full bg-paper-deep text-ink font-semibold">
                Score: {score} / {quizQuestions.length}
              </div>
              <button
                type="button"
                onClick={reset}
                className="px-6 py-3 rounded-full font-semibold border border-line text-ink-soft hover:text-ink hover:border-ink/30 transition-colors"
              >
                Try again
              </button>
            </>
          )}
          {!submitted && !allAnswered && (
            <span className="text-sm text-ink-muted">Answer all questions to check your score.</span>
          )}
        </div>
      </div>
    </section>
  );
}