import { NextResponse } from "next/server";
import { createUser } from "@/lib/users";
import { makeSessionToken, SESSION_COOKIE, cookieOptions } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(req) {
  const { email, password, name } = await req.json();
  if (!email || !password) return NextResponse.json({ error: "Email and password required" }, { status: 400 });
  if (password.length < 6) return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  try {
    const user = await createUser({ email, password, name });
    const token = makeSessionToken(user.id);
    const res = NextResponse.json({ user });
    res.cookies.set(SESSION_COOKIE, token, cookieOptions());
    return res;
  } catch (err) {
    if (err.code === "EMAIL_TAKEN") return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
    return NextResponse.json({ error: "Could not create account" }, { status: 500 });
  }
}
