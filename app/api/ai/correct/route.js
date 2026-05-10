import { NextResponse } from "next/server";
import { getAI, MODEL } from "@/lib/openai";
import { getLanguage } from "@/lib/languages";
import { getCurrentUser } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not logged in" }, { status: 401 });

  const { text, langCode } = await req.json();
  if (!text) return NextResponse.json({ error: "Text is required" }, { status: 400 });
  const lang = getLanguage(langCode);
  if (!lang) return NextResponse.json({ error: "Unknown language" }, { status: 400 });

  const ai = getAI();
  const prompt = `You are an expert ${lang.name} language teacher. Analyze this ${lang.name} text thoroughly:

"${text}"

Return ONLY valid JSON with this exact structure:
{
  "accuracy": <integer 0-100 overall accuracy score>,
  "wordCount": <number of words in original text>,
  "level": "<beginner|intermediate|advanced> — assessed level of the writer>",
  "summary": "<2 sentence overall assessment>",
  "corrected": "<fully corrected version>",
  "natural": "<more fluent, natural-sounding version>",
  "spellingScore": <0-100 spelling accuracy>,
  "grammarScore": <0-100 grammar accuracy>,
  "vocabularyScore": <0-100 vocabulary quality>,
  "punctuationScore": <0-100 punctuation accuracy>,
  "spellingErrors": [
    { "original": "<misspelled word>", "fix": "<correct spelling>", "explanation": "<why>" }
  ],
  "grammarErrors": [
    { "original": "<wrong phrase>", "fix": "<correct phrase>", "explanation": "<rule broken>" }
  ],
  "vocabularyErrors": [
    { "original": "<weak/wrong word>", "fix": "<better word>", "explanation": "<why it's better>" }
  ],
  "punctuationErrors": [
    { "original": "<wrong punctuation use>", "fix": "<correct use>", "explanation": "<rule>" }
  ],
  "strengths": ["<thing done well 1>", "<thing done well 2>"],
  "tips": ["<specific improvement tip 1>", "<specific improvement tip 2>", "<specific improvement tip 3>"],
  "practiceExercise": {
    "instruction": "<short exercise instruction targeting the main weakness>",
    "example": "<example sentence to complete or correct>"
  }
}

Use empty arrays if no errors in a category. Be encouraging but honest. All feedback in English.`;

  try {
    const res = await ai.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });
    const data = JSON.parse(res.choices[0].message.content);
    return NextResponse.json(data);
  } catch (err) {
    console.error("correct error:", err);
    return NextResponse.json({ error: "AI error: " + err.message }, { status: 500 });
  }
}
