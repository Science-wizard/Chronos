import { useState } from "react";
import { AlertTriangle, CheckCircle2, Route } from "lucide-react";

type Choice = "A" | "B" | "C" | null;

export function SimulateView() {
  const [choice, setChoice] = useState<Choice>(null);
  const [decision2, setDecision2] = useState<Choice>(null);

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <p className="text-sm font-medium text-accent mb-2">SIMULATE</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Project execution simulation</h1>
        <p className="mt-3 text-text-secondary max-w-2xl leading-relaxed">
          Make planning decisions and observe their consequences. This is a deterministic learning scenario — not fabricated project data.
        </p>
      </header>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 panel p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-soft text-accent flex items-center justify-center"><Route size={20} /></div>
            <div>
              <h2 className="font-semibold">Scenario: Course Capstone Delivery</h2>
              <p className="text-sm text-text-secondary">You have 14 days to deliver a capstone prototype. Scope includes research, design, build, and presentation.</p>
            </div>
          </div>

          <div className="bg-bg-secondary border border-border-subtle rounded-xl p-5">
            <p className="text-xs font-medium tracking-wide text-accent uppercase mb-2">Decision 1</p>
            <h3 className="font-medium mb-2">A dependency slips: research takes 2 extra days.</h3>
            <p className="text-sm text-text-secondary mb-4">How do you respond?</p>
            <div className="space-y-2">
              {[
                { id: "A" as const, text: "Compress testing and keep full scope", outcome: "Risky: you may hit the date, but quality debt and presentation bugs become likely.", tone: "warn" },
                { id: "B" as const, text: "Cut non-essential scope and protect testing", outcome: "Strong: you preserve quality and delivery confidence by reducing scope intentionally.", tone: "good" },
                { id: "C" as const, text: "Ignore the slip and hope to catch up later", outcome: "Weak: unplanned catch-up usually creates cascading delays near the deadline.", tone: "bad" },
              ].map((o) => (
                <button
                  key={o.id}
                  onClick={() => { setChoice(o.id); setDecision2(null); }}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                    choice === o.id ? "border-accent bg-accent-soft text-text-primary" : "border-border bg-surface hover:bg-surface-hover text-text-secondary"
                  }`}
                >
                  <span className="font-medium text-text-primary mr-2">{o.id}.</span>{o.text}
                </button>
              ))}
            </div>
            {choice && (
              <div className={`mt-4 p-4 rounded-lg text-sm ${
                choice === "B" ? "bg-success-soft text-success" : choice === "A" ? "bg-warning-soft text-warning" : "bg-error-soft text-error"
              }`}>
                {choice === "A" && "Risky: you may hit the date, but quality debt and presentation bugs become likely."}
                {choice === "B" && "Strong: you preserve quality and delivery confidence by reducing scope intentionally."}
                {choice === "C" && "Weak: unplanned catch-up usually creates cascading delays near the deadline."}
              </div>
            )}
          </div>

          {choice && (
            <div className="bg-bg-secondary border border-border-subtle rounded-xl p-5 animate-fade-in">
              <p className="text-xs font-medium tracking-wide text-accent uppercase mb-2">Decision 2</p>
              <h3 className="font-medium mb-2">You have one 3-hour deep-work block before demo day.</h3>
              <p className="text-sm text-text-secondary mb-4">Where do you invest it?</p>
              <div className="space-y-2">
                {[
                  { id: "A" as const, text: "Rehearse demo and fix critical path bugs", good: true },
                  { id: "B" as const, text: "Add a new feature you haven't tested", good: false },
                  { id: "C" as const, text: "Polish slides only, skip technical rehearsal", good: false },
                ].map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setDecision2(o.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                      decision2 === o.id ? "border-accent bg-accent-soft text-text-primary" : "border-border bg-surface hover:bg-surface-hover text-text-secondary"
                    }`}
                  >
                    <span className="font-medium text-text-primary mr-2">{o.id}.</span>{o.text}
                  </button>
                ))}
              </div>
              {decision2 && (
                <div className={`mt-4 p-4 rounded-lg text-sm ${decision2 === "A" ? "bg-success-soft text-success" : "bg-warning-soft text-warning"}`}>
                  {decision2 === "A"
                    ? "Good execution choice: you reduced delivery risk where it matters most."
                    : "This adds risk. Before a deadline, protect critical-path quality and rehearsal over new scope."}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="panel p-6">
          <h3 className="font-semibold mb-4">Simulation state</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-border-subtle"><span className="text-text-secondary">Timeline</span><span>14 days</span></div>
            <div className="flex items-center justify-between py-2 border-b border-border-subtle"><span className="text-text-secondary">Scope slip</span><span className="text-warning">+2 days</span></div>
            <div className="flex items-center justify-between py-2 border-b border-border-subtle"><span className="text-text-secondary">Decision 1</span><span>{choice ?? "Pending"}</span></div>
            <div className="flex items-center justify-between py-2 border-b border-border-subtle"><span className="text-text-secondary">Decision 2</span><span>{decision2 ?? "Pending"}</span></div>
            <div className="pt-2">
              {choice === "B" && decision2 === "A" ? (
                <div className="flex items-center gap-2 text-success"><CheckCircle2 size={16} /> Delivery confidence: high</div>
              ) : choice || decision2 ? (
                <div className="flex items-center gap-2 text-warning"><AlertTriangle size={16} /> Delivery confidence: at risk</div>
              ) : (
                <div className="text-text-muted">Make decisions to see outcome.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
