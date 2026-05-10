"use client";

import { useEffect, useState } from "react";
import { Mic, MicOff, Check } from "lucide-react";
import SpeakButton from "@/components/SpeakButton";

function score(target, heard) {
  const a = target.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
  const b = heard.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
  if (!a || !b) return 0;
  const longer = Math.max(a.length, b.length);
  let matches = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i]) matches++;
  }
  return Math.round((matches / longer) * 100);
}

export default function PracticeRoom({ langCode, topicId, voice }) {
  const [phrases, setPhrases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);
  const [heard, setHeard] = useState("");
  const [result, setResult] = useState(null);
  const [listening, setListening] = useState(false);

  async function load() {
    setLoading(true); setError(""); setPhrases([]); setIndex(0); setHeard(""); setResult(null);
    try {
      const res = await fetch("/api/ai/phrases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ langCode, topicId, count: 8 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setPhrases(data.phrases || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function listen() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Speech recognition not supported in this browser. Try Chrome."); return; }
    setHeard(""); setResult(null);
    const rec = new SR();
    rec.lang = voice;
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setHeard(text);
      setResult({ pct: score(phrases[index].text, text) });
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
    setListening(true);
  }

  if (loading) return <div className="card mt-8 p-8 text-center text-text-muted">Loading practice phrases…</div>;
  if (error) return <div className="card mt-8 p-6 text-center text-danger">{error}</div>;
  if (!phrases.length) return null;

  const phrase = phrases[index];

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center justify-end">
        <p className="text-sm text-text-muted">Phrase {index + 1} / {phrases.length}</p>
      </div>

      <div className="card p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-2xl font-bold">{phrase.text}</p>
            <p className="mt-1 text-text-muted">{phrase.english}</p>
            {phrase.tip && <p className="mt-2 rounded-xl bg-surface-2 px-3 py-2 text-sm text-text-muted">{phrase.tip}</p>}
          </div>
          <SpeakButton text={phrase.text} lang={voice} size="md" />
        </div>

        <button onClick={listen} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${listening ? "bg-danger/15 text-danger" : "btn-primary"}`}>
          {listening ? <><MicOff size={16} /> Listening…</> : <><Mic size={16} /> Tap to speak</>}
        </button>

        {heard && <p className="text-sm text-text-muted">You said: <span className="font-semibold text-text">{heard}</span></p>}
        {result && (
          <div className="rounded-2xl border border-border bg-surface-2 p-4">
            <div className="flex items-center gap-3">
              <div className="text-3xl font-black text-primary">{result.pct}%</div>
              {result.pct >= 70 && <Check size={22} className="text-success" />}
            </div>
            <div className="mt-2 h-2 rounded-full bg-surface overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${result.pct}%` }} />
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button onClick={() => { setIndex((i) => Math.max(0, i - 1)); setHeard(""); setResult(null); }} disabled={index === 0} className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold disabled:opacity-40">
          ← Back
        </button>
        <button onClick={() => { setIndex((i) => Math.min(phrases.length - 1, i + 1)); setHeard(""); setResult(null); }} disabled={index === phrases.length - 1} className="btn-primary inline-block rounded-full px-5 py-2 text-sm font-semibold disabled:opacity-50">
          Next →
        </button>
      </div>
    </div>
  );
}
