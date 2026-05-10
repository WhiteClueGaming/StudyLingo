"use client";

import { useState } from "react";
import { Mic, MicOff, Send } from "lucide-react";
import SpeakButton from "@/components/SpeakButton";

export default function ConversationRoom({ lang }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);

  async function startConversation() {
    setMessages([]);
    setError("");
    setStarted(true);
    await send([], "");
  }

  async function send(history, userMsg) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ai/converse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ langCode: lang.code, history, userMessage: userMsg }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      const botMsg = { role: "assistant", text: data.reply, en: data.replyEn, correction: data.correction, hint: data.hint };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function sendUser() {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", text: input };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");
    await send(newHistory, input);
  }

  function listen() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Speech recognition not supported. Try Chrome."); return; }
    const rec = new SR();
    rec.lang = lang.voice;
    rec.onresult = (e) => setInput(e.results[0][0].transcript);
    rec.onend = () => setListening(false);
    rec.start();
    setListening(true);
  }

  if (!started) {
    return (
      <div className="mt-10 flex flex-col items-center gap-6 text-center">
        <p className="text-text-muted">Chat freely with your AI tutor in {lang.name}. Get gentle corrections as you go.</p>
        <button onClick={startConversation} className="btn-primary rounded-full px-8 py-3 text-base font-bold">
          Start talking
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex justify-end">
        <button onClick={() => { setStarted(false); setMessages([]); }} className="text-sm text-text-muted hover:text-primary">
          Restart
        </button>
      </div>

      {error && (
        <div className="mt-3 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">{error}</div>
      )}

      <div className="card mt-4 min-h-64 space-y-4 p-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-xs rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "bg-primary text-white" : "bg-surface-2"}`}>
              <p className="font-medium">{m.text}</p>
              
              {m.role === "assistant" && <div className="mt-2"><SpeakButton text={m.text} lang={lang.voice} /></div>}
            </div>
          </div>
        ))}
        {loading && <div className="text-sm text-text-muted">Tutor is typing…</div>}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendUser()}
          placeholder={`Type in ${lang.name}…`}
          className="field flex-1"
        />
        <button
          onClick={listen}
          className={`grid h-11 w-11 place-items-center rounded-xl border border-border ${listening ? "bg-danger/10 text-danger" : "bg-surface hover:bg-surface-2"}`}
        >
          {listening ? <MicOff size={16} /> : <Mic size={16} />}
        </button>
        <button
          onClick={sendUser}
          disabled={loading || !input.trim()}
          className="btn-primary grid h-11 w-11 place-items-center rounded-xl disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </div>

      {messages.at(-1)?.hint && (
        <p className="mt-2 text-xs text-text-muted">
          Try saying: <button onClick={() => setInput(messages.at(-1).hint)} className="text-primary hover:underline">{messages.at(-1).hint}</button>
        </p>
      )}
    </div>
  );
}
