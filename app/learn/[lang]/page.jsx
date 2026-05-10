import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getProgress } from "@/lib/users";
import { getLanguage, TOPICS } from "@/lib/languages";
import Navbar from "@/components/Navbar";
import { ArrowLeft, ArrowRight, CheckCircle2, BookOpen } from "lucide-react";

export default async function TopicsPage({ params }) {
  const { lang: code } = await params;
  const lang = getLanguage(code);
  if (!lang) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const progress = await getProgress(user.id);
  const done = new Set(progress.lessonsCompleted);
  const scores = progress.quizScores || {};

  return (
    <main className="min-h-screen">
      <Navbar user={user} />
      <section className="mx-auto max-w-6xl px-5 pt-8">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-primary">
          <ArrowLeft size={14} /> All languages
        </Link>
        <div className="mt-6 flex items-center gap-4">
          <span className="text-5xl">{lang.flag}</span>
          <div>
            <h1 className="text-3xl font-extrabold">{lang.name} <span className="text-text-muted">/ {lang.native}</span></h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-8 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {TOPICS.map((topic, i) => {
            const key = `${code}:${topic.id}`;
            const isDone = done.has(key);
            const score = scores[key];
            return (
              <div key={topic.id} className="card flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-text-muted">Lesson {i + 1}</div>
                      <div className="text-lg font-extrabold">{topic.title}</div>
                    </div>
                  </div>
                  {isDone && <CheckCircle2 size={20} className="text-success shrink-0" />}
                </div>
                <p className="mt-3 text-sm text-text-muted">{topic.desc}</p>
                {score && (
                  <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                    Best: {score.score}/{score.total}
                  </span>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href={`/learn/${code}/${topic.id}`} className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold">
                    <BookOpen size={14} /> Lesson
                  </Link>
                  <Link href={`/vocab/${code}/${topic.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-2">
                    Vocab
                  </Link>
                  <Link href={`/practice/${code}/${topic.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-2">
                    Speak
                  </Link>
                  <Link href={`/quiz/${code}/${topic.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-2">
                    Quiz <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
