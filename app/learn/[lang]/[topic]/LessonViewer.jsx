"use client";

import { useEffect, useRef, useState } from "react";
import { renderMarkdown } from "@/lib/markdown";
import SpeakButton from "@/components/SpeakButton";

export default function LessonViewer({ langCode, topicId, voice }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const abort = useRef(null);

  async function load() {
    if (abort.current) abort.current.abort();
    abort.current = new AbortController();
    setText(""); setError(""); setLoading(true);
    try {
      const res = await fetch("/api/ai/lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ langCode, topicId }),
        signal: abort.current.signal,
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || "Failed"); }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        setText(buf);
      }
    } catch (e) {
      if (e.name !== "AbortError") setError(e.message || "Could not load lesson");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); return () => abort.current?.abort(); }, []);

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center justify-end gap-3">
        <div className="flex items-center gap-2">
          {text && <SpeakButton text={text} lang={voice} />}
          <button onClick={() => load()} disabled={loading} className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold hover:bg-surface-2 disabled:opacity-50">
            {loading ? "Loading…" : "Regenerate"}
          </button>
        </div>
      </div>
      <div className="card min-h-64 p-6 md:p-8">
        {error && <p className="text-danger">{error}</p>}
        {!error && text && <article className="markdown" dangerouslySetInnerHTML={{ __html: renderMarkdown(text) }} />}
        {loading && !text && <p className="text-text-muted">Writing your lesson…</p>}
      </div>
    </div>
  );
}
