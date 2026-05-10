"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X, ArrowLeft, ArrowRight, RefreshCw, Trophy } from "lucide-react";
import SpeakButton from "@/components/SpeakButton";

export default function QuizRunner({ langCode, topicId, voice }) {
  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [done, setDone] = useState(false);
  const submitted = useRef(false);

  async function load() {
    setLoading(true); setError(""); setQuestions(null); setIndex(0);
    setAnswers({}); setRevealed({}); setDone(false); submitted.current = false;
    try {
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ langCode, topicId, count: 6 }),
      });
      const data = await res.json();
      if (!res.ok || !data.questions) throw new Error(data.error || "Failed");
      setQuestions(data.questions);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function pick(qi, ci) {
    if (revealed[qi]) return;
    setAnswers((a) => ({ ...a, [qi]: ci }));
    setRevealed((r) => ({ ...r, [qi]: true }));
  }

  const score = questions?.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0) || 0;

  useEffect(() => {
    if (!questions || Object.keys(revealed).length !== questions.length || submitted.current) return;
    submitted.current = true;
    setDone(true);
    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ langCode, topicId, score, total: questions.length }),
    }).catch(() => {});
  }, [revealed, questions]);

  if (loading) return <div className="card mt-8 p-8 text-center text-text-muted">Building your quiz…</div>;
  if (error) return <div className="card mt-8 p-6 text-center"><p className="text-danger">{error}</p><button onClick={() => load()} className="btn-primary mt-4 inline-block rounded-full px-4 py-2 text-sm font-semibold">Try again</button></div>;
  if (!questions?.length) return null;

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="card mt-8 overflow-hidden">
        <div className="flex flex-col items-center py-10 text-center" style={{ background: "linear-gradient(135deg, rgb(var(--primary)/0.08), rgb(var(--accent)/0.08))" }}>
          <Trophy size={36} className="text-primary" />
          <div className="mt-4 text-5xl font-black">{score}<span className="text-2xl text-text-muted"> / {questions.length}</span></div>
          <div className="mt-1 text-lg font-bold text-primary">{pct >= 80 ? "Great job!" : pct >= 50 ? "Getting there!" : "Keep practising!"}</div>
        </div>
        <div className="space-y-3 p-5">
          {questions.map((q, i) => (
            <div key={i} className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold">{q.prompt}</p>
                {answers[i] === q.correct ? <Check size={16} className="shrink-0 text-success" /> : <X size={16} className="shrink-0 text-danger" />}
              </div>
              {answers[i] !== q.correct && <p className="mt-1 text-xs text-text-muted">Correct: <span className="text-success">{q.choices[q.correct]}</span></p>}
              {q.explanation && <p className="mt-1 text-xs text-text-muted">{q.explanation}</p>}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-border px-5 py-4">
          <button onClick={() => load()} className="btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold">
            <RefreshCw size={14} /> New quiz
          </button>
        </div>
      </div>
    );
  }

  const q = questions[index];
  const chosenIndex = answers[index];
  const isRevealed = revealed[index];

  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-text-muted">Q {index + 1} / {questions.length}</p>
      </div>
      <div className="h-1.5 w-full rounded-full bg-surface-2 mb-5">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
      </div>
      <div className="card p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="text-lg font-semibold">{q.prompt}</p>
          <SpeakButton text={q.prompt} lang={voice} />
        </div>
        <div className="mt-5 grid gap-2.5">
          {q.choices.map((c, ci) => {
            let cls = "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-all ";
            if (!isRevealed) cls += "border-border bg-surface hover:bg-surface-2";
            else if (ci === q.correct) cls += "border-success/40 bg-success/10";
            else if (ci === chosenIndex) cls += "border-danger/40 bg-danger/10";
            else cls += "border-border bg-surface opacity-60";
            return (
              <button key={ci} disabled={isRevealed} onClick={() => pick(index, ci)} className={cls}>
                <span className="flex items-center gap-3">
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-border bg-surface-2 text-xs font-bold">{String.fromCharCode(65 + ci)}</span>
                  <span>{c}</span>
                </span>
                {isRevealed && ci === q.correct && <Check size={16} className="text-success" />}
                {isRevealed && ci === chosenIndex && ci !== q.correct && <X size={16} className="text-danger" />}
              </button>
            );
          })}
        </div>
        {isRevealed && q.explanation && (
          <div className="mt-4 rounded-2xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
            <span className="font-semibold text-primary">Why: </span>{q.explanation}
          </div>
        )}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <button onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold disabled:opacity-40">
          <ArrowLeft size={14} /> Back
        </button>
        <button onClick={() => index < questions.length - 1 && setIndex((i) => i + 1)} disabled={!isRevealed || index === questions.length - 1} className="btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold disabled:opacity-50">
          Next <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
