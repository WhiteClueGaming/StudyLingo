import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";
import { recordQuizScore } from "@/lib/users";

export const runtime = "nodejs";

export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  const { langCode, topicId, score, total } = await req.json();
  await recordQuizScore(user.id, langCode, topicId, score, total);
  return NextResponse.json({ ok: true });
}
