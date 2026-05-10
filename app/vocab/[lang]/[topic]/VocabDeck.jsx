"use client";

import { useEffect, useState } from "react";
import SpeakButton from "@/components/SpeakButton";
import { RefreshCw } from "lucide-react";

export default function VocabDeck({ langCode, topicId, voice }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true); setError(""); setItems([]);
    try {
      const res = await fetch("/api/ai/vocab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ langCode, topicId, count: 10 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setItems(data.items || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center justify-end">
        <button onClick={() => load()} disabled={loading} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold hover:bg-surface-2 disabled:opacity-50">
          <RefreshCw size={12} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>
      {error && <p className="text-danger">{error}</p>}
      {loading && <p className="text-text-muted">Loading...</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item, i) => (
          <div key={i} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xl font-extrabold">{item.word}</div>
                <div className="text-sm text-primary">{item.translation}</div>
                {item.pos && <div className="mt-0.5 text-xs text-text-muted italic">{item.pos}</div>}
              </div>
              <SpeakButton text={item.word} lang={voice} />
            </div>
            {item.example && (
              <div className="mt-3 rounded-xl bg-surface-2 px-3 py-2 text-sm">
                <p>{item.example}</p>
                {item.exampleEn && <p className="mt-1 text-text-muted">{item.exampleEn}</p>}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
