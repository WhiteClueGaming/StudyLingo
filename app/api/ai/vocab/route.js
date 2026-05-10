import { NextResponse } from "next/server";
import { getAI, MODEL } from "@/lib/openai";
import { getLanguage, getTopic } from "@/lib/languages";
import { getCurrentUser } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not logged in" }, { status: 401 });

  const { langCode, topicId, count = 10 } = await req.json();
  const lang = getLanguage(langCode);
  const topic = getTopic(topicId);
  if (!lang || !topic) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const ai = getAI();
  const prompt = `List ${count} key ${lang.name} vocabulary words for the grammar topic "${topic.title}".

Return ONLY valid JSON:
{
  "items": [
    {
      "word": "${lang.name} word",
      "translation": "English meaning",
      "pos": "part of speech",
      "example": "example sentence in ${lang.name}",
      "exampleEn": "English translation of example"
    }
  ]
}`;

  try {
    const res = await ai.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });
    const data = JSON.parse(res.choices[0].message.content);
    return NextResponse.json(data);
  } catch (err) {
    console.error("vocab error:", err);
    return NextResponse.json({ error: "AI error: " + err.message }, { status: 500 });
  }
}
