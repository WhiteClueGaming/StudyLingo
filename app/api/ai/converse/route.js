import { NextResponse } from "next/server";
import { getAI, MODEL } from "@/lib/openai";
import { getLanguage } from "@/lib/languages";
import { getCurrentUser } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not logged in" }, { status: 401 });

  const { langCode, history = [], userMessage } = await req.json();
  const lang = getLanguage(langCode);
  if (!lang) return NextResponse.json({ error: "Language not found" }, { status: 404 });

  const ai = getAI();

  const system = `You are a friendly ${lang.name} conversation tutor. Chat naturally with the student in ${lang.name}. Keep replies short (1-3 sentences). Gently correct mistakes when you notice them.

Respond ONLY with valid JSON:
{
  "reply": "your ${lang.name} response",
  "replyEn": "English translation of your reply",
  "correction": { "wrong": "what they said wrong", "fixed": "the correct version", "note": "brief explanation" } or null,
  "hint": "a helpful ${lang.name} phrase they could say next" or null
}`;

  const msgs = [{ role: "system", content: system }];

  if (!userMessage) {
    msgs.push({ role: "user", content: `Greet the student warmly and start a friendly conversation in ${lang.name}.` });
  } else {
    for (const m of history) {
      msgs.push({ role: m.role === "user" ? "user" : "assistant", content: m.text });
    }
    msgs.push({ role: "user", content: userMessage });
  }

  try {
    const res = await ai.chat.completions.create({
      model: MODEL,
      messages: msgs,
      response_format: { type: "json_object" },
    });
    const data = JSON.parse(res.choices[0].message.content);
    return NextResponse.json(data);
  } catch (err) {
    console.error("converse error:", err);
    return NextResponse.json({ error: "AI error: " + err.message }, { status: 500 });
  }
}
