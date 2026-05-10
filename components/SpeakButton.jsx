"use client";

import { useState } from "react";
import { Volume2, Square } from "lucide-react";

export default function SpeakButton({ text, lang = "en-US", size = "sm" }) {
  const [speaking, setSpeaking] = useState(false);

  function speak() {
    if (!window.speechSynthesis) return;
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  }

  const dims = size === "lg" ? "h-11 w-11" : size === "md" ? "h-9 w-9" : "h-8 w-8";

  return (
    <button type="button" onClick={speak} className={`inline-grid place-items-center rounded-full border border-border bg-surface ${dims} text-text-muted hover:bg-surface-2 hover:text-primary ${speaking ? "text-primary" : ""}`}>
      {speaking ? <Square size={14} /> : <Volume2 size={14} />}
    </button>
  );
}
