"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp, BookOpen, Target, Sparkles, Pencil } from "lucide-react";

function ScoreRing({ score, size = 80 }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const fill = (score / 100) * circ;
  const color = score >= 80 ? "#4ade80" : score >= 60 ? "#facc15" : "#f87171";

  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <circle cx="32" cy="32" r={r} fill="none" stroke="rgb(30 41 59)" strokeWidth="7" />
      <circle
        cx="32" cy="32" r={r}
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeDasharray={`${fill} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="37" textAnchor="middle" fill={color} fontSize="13" fontWeight="800">{score}</text>
    </svg>
  );
}

function ScoreBar({ label, score }) {
  const color = score >= 80 ? "bg-success" : score >= 60 ? "bg-warning" : "bg-danger";
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="font-semibold">{label}</span>
        <span className="text-text-muted">{score}/100</span>
      </div>
      <div className="h-2 rounded-full bg-surface-2 overflow-hidden">
        <div className={`h-2 rounded-full ${color} transition-all`} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

function ErrorList({ errors, color }) {
  const [open, setOpen] = useState({});
  if (!errors?.length) return (
    <div className="flex items-center gap-2 rounded-xl bg-success/10 p-3 text-sm text-success">
      <Check size={14} /> None found
    </div>
  );
  return (
    <div className="space-y-2">
      {errors.map((e, i) => (
        <div key={i} className="rounded-xl border border-border bg-surface p-3">
          <button className="flex w-full items-center justify-between gap-2 text-left" onClick={() => setOpen(o => ({ ...o, [i]: !o[i] }))}>
            <div className="flex items-center gap-2 text-sm">
              <span className={`rounded-full ${color} px-2 py-0.5 text-xs font-bold line-through`}>{e.original}</span>
              <span className="text-text-muted">→</span>
              <span className="font-semibold text-success">{e.fix}</span>
            </div>
            {open[i] ? <ChevronUp size={14} className="text-text-muted shrink-0" /> : <ChevronDown size={14} className="text-text-muted shrink-0" />}
          </button>
          {open[i] && (
            <p className="mt-2 text-xs text-text-muted border-t border-border pt-2">{e.explanation}</p>
          )}
        </div>
      ))}
    </div>
  );
}

const TABS = ["Overview", "Spelling", "Grammar", "Vocabulary", "Learn"];

export default function CorrectionForm({ languages }) {
  const [text, setText] = useState("");
  const [langCode, setLangCode] = useState("es");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("Overview");

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    setTab("Overview");
    try {
      const res = await fetch("/api/ai/correct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, langCode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const langName = languages.find((l) => l.code === langCode)?.name;

  return (
    <div className="mt-8">
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold">Language</label>
            <select value={langCode} onChange={(e) => setLangCode(e.target.value)} className="field">
              {languages.map((l) => (
                <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="btn-primary w-full rounded-xl py-3 text-sm font-semibold disabled:opacity-50"
            >
              {loading ? "Analyzing…" : "Analyze my writing"}
            </button>
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label className="text-sm font-semibold">Your text in {langName}</label>
            {text && <span className="text-xs text-text-muted">{text.trim().split(/\s+/).filter(Boolean).length} words</span>}
          </div>
          <textarea
            required
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Write a few sentences in ${langName}…`}
            className="field resize-none"
          />
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
      </form>

      {loading && (
        <div className="mt-8 grid place-items-center py-12 text-text-muted text-sm">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent mb-3" />
          Analyzing your writing…
        </div>
      )}

      {result && (
        <div className="mt-8 space-y-5">
          <div className="card p-5">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-5">
                <ScoreRing score={result.accuracy ?? 0} size={90} />
                <div>
                  <div className="text-2xl font-black">{result.accuracy ?? 0}% accurate</div>
                  <div className="mt-0.5 text-sm text-text-muted capitalize">{result.level} level · {result.wordCount} words</div>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{result.summary}</p>
                </div>
              </div>
              <div className="flex-1 space-y-2.5 sm:border-l sm:border-border sm:pl-5">
                <ScoreBar label="Spelling" score={result.spellingScore ?? 100} />
                <ScoreBar label="Grammar" score={result.grammarScore ?? 100} />
                <ScoreBar label="Vocabulary" score={result.vocabularyScore ?? 100} />
                <ScoreBar label="Punctuation" score={result.punctuationScore ?? 100} />
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto gap-1 border-b border-border pb-0">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`shrink-0 rounded-t-xl px-4 py-2 text-sm font-semibold transition-colors ${tab === t ? "bg-surface text-primary border border-b-transparent border-border" : "text-text-muted hover:text-text"}`}
              >
                {t}
                {t === "Spelling" && result.spellingErrors?.length > 0 && (
                  <span className="ml-1.5 rounded-full bg-danger/20 px-1.5 text-xs text-danger">{result.spellingErrors.length}</span>
                )}
                {t === "Grammar" && result.grammarErrors?.length > 0 && (
                  <span className="ml-1.5 rounded-full bg-warning/20 px-1.5 text-xs text-warning">{result.grammarErrors.length}</span>
                )}
                {t === "Vocabulary" && result.vocabularyErrors?.length > 0 && (
                  <span className="ml-1.5 rounded-full bg-primary/20 px-1.5 text-xs text-primary">{result.vocabularyErrors.length}</span>
                )}
              </button>
            ))}
          </div>

          {tab === "Overview" && (
            <div className="space-y-4">
              {result.strengths?.length > 0 && (
                <div className="card p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-success">
                    <Check size={15} /> What you did well
                  </div>
                  <ul className="space-y-1.5">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mt-0.5 text-success">✓</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="card p-4">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">Corrected</div>
                <p className="text-sm leading-relaxed">{result.corrected}</p>
              </div>
              {result.natural && result.natural !== result.corrected && (
                <div className="card p-4">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">More natural version</div>
                  <p className="text-sm leading-relaxed text-primary">{result.natural}</p>
                </div>
              )}
            </div>
          )}

          {tab === "Spelling" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Spelling score:</span>
                <span className={result.spellingScore >= 80 ? "text-success" : result.spellingScore >= 60 ? "text-warning" : "text-danger"}>
                  {result.spellingScore}/100
                </span>
              </div>
              <ErrorList errors={result.spellingErrors} color="bg-danger/10 text-danger" />
            </div>
          )}

          {tab === "Grammar" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Grammar score:</span>
                <span className={result.grammarScore >= 80 ? "text-success" : result.grammarScore >= 60 ? "text-warning" : "text-danger"}>
                  {result.grammarScore}/100
                </span>
              </div>
              <ErrorList errors={result.grammarErrors} color="bg-warning/10 text-warning" />
            </div>
          )}

          {tab === "Vocabulary" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <span>Vocabulary score:</span>
                <span className={result.vocabularyScore >= 80 ? "text-success" : result.vocabularyScore >= 60 ? "text-warning" : "text-danger"}>
                  {result.vocabularyScore}/100
                </span>
              </div>
              <ErrorList errors={result.vocabularyErrors} color="bg-primary/10 text-primary" />
              {result.punctuationErrors?.length > 0 && (
                <>
                  <div className="pt-2 text-sm font-semibold">Punctuation</div>
                  <ErrorList errors={result.punctuationErrors} color="bg-accent/10 text-accent" />
                </>
              )}
            </div>
          )}

          {tab === "Learn" && (
            <div className="space-y-4">
              {result.tips?.length > 0 && (
                <div className="card p-4">
                  <div className="mb-3 flex items-center gap-2 font-bold">
                    <Sparkles size={16} className="text-primary" /> Tips to improve
                  </div>
                  <ol className="space-y-2">
                    {result.tips.map((tip, i) => (
                      <li key={i} className="flex gap-3 text-sm">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                        <span className="leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {result.practiceExercise && (
                <div className="card p-4">
                  <div className="mb-3 flex items-center gap-2 font-bold">
                    <Pencil size={16} className="text-accent" /> Practice exercise
                  </div>
                  <p className="text-sm text-text-muted">{result.practiceExercise.instruction}</p>
                  <div className="mt-3 rounded-xl bg-surface-2 px-4 py-3 font-mono text-sm italic">
                    {result.practiceExercise.example}
                  </div>
                </div>
              )}
              <div className="card p-4">
                <div className="mb-3 flex items-center gap-2 font-bold">
                  <BookOpen size={16} className="text-success" /> Mistakes summary
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  {[
                    { label: "Spelling", count: result.spellingErrors?.length ?? 0, color: "text-danger" },
                    { label: "Grammar", count: result.grammarErrors?.length ?? 0, color: "text-warning" },
                    { label: "Vocabulary", count: result.vocabularyErrors?.length ?? 0, color: "text-primary" },
                    { label: "Punctuation", count: result.punctuationErrors?.length ?? 0, color: "text-accent" },
                  ].map((c) => (
                    <div key={c.label} className="rounded-xl bg-surface-2 p-3 text-center">
                      <div className={`text-2xl font-black ${c.color}`}>{c.count}</div>
                      <div className="mt-0.5 text-xs text-text-muted">{c.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => { setResult(null); setText(""); }}
            className="w-full rounded-xl border border-border bg-surface py-3 text-sm font-semibold hover:bg-surface-2 transition-colors"
          >
            Check another text
          </button>
        </div>
      )}
    </div>
  );
}
