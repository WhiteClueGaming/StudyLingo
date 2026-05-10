import { NextResponse } from "next/server";
import { verifyUser } from "@/lib/users";
import { makeSessionToken, SESSION_COOKIE, cookieOptions } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(req) {
  const { email, password } = await req.json();
  if (!email || !password) return NextResponse.json({ error: "Email and password required" }, { status: 400 });
  const user = await verifyUser({ email, password });
  if (!user) return NextResponse.json({ error: "Wrong email or password" }, { status: 401 });
  const token = makeSessionToken(user.id);
  const res = NextResponse.json({ user });
  res.cookies.set(SESSION_COOKIE, token, cookieOptions());
  return res;
}
