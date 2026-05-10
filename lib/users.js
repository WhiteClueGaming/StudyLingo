import bcrypt from "bcryptjs";
import { nanoid } from "nanoid";
import { getDb } from "./mongodb";

export async function findUserByEmail(email) {
  const db = await getDb();
  return db.collection("users").findOne({ email: email.toLowerCase() });
}

export async function findUserById(id) {
  const db = await getDb();
  return db.collection("users").findOne({ id });
}

export async function createUser({ email, password, name }) {
  const db = await getDb();
  const existing = await findUserByEmail(email);
  if (existing) {
    const err = new Error("Email already registered");
    err.code = "EMAIL_TAKEN";
    throw err;
  }
  const id = nanoid();
  const hash = await bcrypt.hash(password, 10);
  const user = {
    id,
    email: email.toLowerCase(),
    name: name || email.split("@")[0],
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  };
  await db.collection("users").insertOne(user);
  return { id, email: user.email, name: user.name };
}

export async function verifyUser({ email, password }) {
  const user = await findUserByEmail(email);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  return { id: user.id, email: user.email, name: user.name };
}

export async function getProgress(userId) {
  const db = await getDb();
  const row = await db.collection("progress").findOne({ userId });
  return row || { lessonsCompleted: [], quizScores: {} };
}

export async function recordLessonDone(userId, langCode, topicId) {
  const db = await getDb();
  const key = `${langCode}:${topicId}`;
  await db.collection("progress").updateOne(
    { userId },
    { $addToSet: { lessonsCompleted: key } },
    { upsert: true }
  );
}

export async function recordQuizScore(userId, langCode, topicId, score, total) {
  const db = await getDb();
  const key = `${langCode}:${topicId}`;
  const row = await getProgress(userId);
  const prev = row.quizScores?.[key];
  if (!prev || prev.score < score) {
    await db.collection("progress").updateOne(
      { userId },
      { $set: { [`quizScores.${key}`]: { score, total, at: new Date().toISOString() } } },
      { upsert: true }
    );
  }
}
