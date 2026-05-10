import crypto from "node:crypto";
import { cookies } from "next/headers";
import { findUserById } from "./users";

const COOKIE = "studylingo_session";
const SECRET = process.env.SESSION_SECRET || "studylingo-secret-key";
const MAX_AGE = 60 * 60 * 24 * 30;

function makeToken(userId) {
  const data = Buffer.from(JSON.stringify({ uid: userId, exp: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  const sig = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function readToken(token) {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
  if (expected.length !== sig.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString());
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "none",
    path: "/",
    maxAge: MAX_AGE,
    secure: true,
  };
}

export function makeSessionToken(userId) {
  return makeToken(userId);
}

export const SESSION_COOKIE = COOKIE;

export async function destroySession(res) {
  if (res) {
    res.cookies.set(COOKIE, "", { ...cookieOptions(), maxAge: 0 });
  } else {
    const store = await cookies();
    store.delete(COOKIE);
  }
}

export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  const payload = readToken(token);
  if (!payload?.uid) return null;
  const doc = await findUserById(payload.uid);
  if (!doc) return null;
  return { id: doc.id, email: doc.email, name: doc.name };
}
