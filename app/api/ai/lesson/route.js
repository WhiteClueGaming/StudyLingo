import { getAI, MODEL } from "@/lib/openai";
import { getLanguage, getTopic } from "@/lib/languages";
import { getCurrentUser } from "@/lib/session";
import { recordLessonDone } from "@/lib/users";

export const runtime = "nodejs";

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return new Response(JSON.stringify({ error: "Not logged in" }), { status: 401 });

  const { langCode, topicId } = await req.json();
  const lang = getLanguage(langCode);
  const topic = getTopic(topicId);
  if (!lang || !topic) return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });

  const ai = getAI();
  const prompt = `You are a ${lang.name} grammar teacher. Write a lesson about "${topic.title}" in ${lang.name}.

Use clear headings, examples in ${lang.name} with English translations in parentheses, and keep it practical.
Format in markdown. Focus on grammar rules, 3-5 examples, and common mistakes to avoid.
Keep it concise — around 400 words.`;

  try {
    const stream = await ai.chat.completions.create({
      model: MODEL,
      stream: true,
      messages: [{ role: "user", content: prompt }],
    });

    recordLessonDone(user.id, langCode, topicId).catch(() => {});

    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content || "";
          if (text) controller.enqueue(new TextEncoder().encode(text));
        }
        controller.close();
      },
    });

    return new Response(readable, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  } catch (err) {
    console.error("lesson error:", err);
    return new Response(JSON.stringify({ error: "AI error: " + err.message }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
}
