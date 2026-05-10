import { NextResponse } from "next/server";
import { getAI, MODEL } from "@/lib/openai";
import { getLanguage, getTopic } from "@/lib/languages";
import { getCurrentUser } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not logged in" }, { status: 401 });

  const { langCode, topicId, count = 6 } = await req.json();
  const lang = getLanguage(langCode);
  const topic = getTopic(topicId);
  if (!lang || !topic) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const ai = getAI();
  const prompt = `Create ${count} multiple-choice grammar questions about "${topic.title}" in ${lang.name}.

Return ONLY valid JSON in this exact format:
{
  "questions": [
    {
      "prompt": "question text",
      "choices": ["option A", "option B", "option C", "option D"],
      "correct": 0,
      "explanation": "brief explanation"
    }
  ]
}

Mix question types: fill in the blank, translation, error spotting. Keep choices plausible.`;

  try {
    const res = await ai.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });
    const data = JSON.parse(res.choices[0].message.content);
    return NextResponse.json(data);
  } catch (err) {
    console.error("quiz error:", err);
    return NextResponse.json({ error: "AI error: " + err.message }, { status: 500 });
  }
}
